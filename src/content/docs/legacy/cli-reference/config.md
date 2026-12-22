---
banner:
  content: This page describes the legacy Python workspace CLI. For the current one, see Winter Workspace.
title: config.toml Reference
description: Every key in .winter/config.toml and the .winter/config.local.toml overlay — types, defaults, and behavior.
---

Winter reads two files and merges them: the committed workspace config and a gitignored per-user overlay.

- `.winter/config.toml` — the committed workspace config (repo list, excludes, defaults).
- `.winter/config.local.toml` — a gitignored overlay for per-user settings. It uses the same schema and overrides the
  shared config key by key.

## Top-level keys

| Key                    | Type          | Default    | Meaning                                                                                                                                                                                                                                       |
| ---------------------- | ------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `main_branch`          | string        | `"main"`   | Workspace-default main branch. Each `[[project_repository]]` may override it.                                                                                                                                                                 |
| `session_prefix`       | string        | `"winter"` | tmux session prefix used by the service-orchestration extension.                                                                                                                                                                              |
| `adopt_extensions`     | string        | `"winter"` | How aggressively standalone repos contribute skills/agents: `winter`, `all`, or `none` (see below).                                                                                                                                           |
| `doctor`               | string (path) | —          | Optional workspace-level `winter doctor` probe script, relative to the workspace root, must be executable.                                                                                                                                    |
| `lint`                 | string (path) | —          | Optional workspace-level `winter lint` check script, relative to the workspace root, must be executable.                                                                                                                                      |
| `[capabilities]`       | table         | `{}`       | Maps capability slot names to provider extension names (e.g. `service = "winter-service-tmux"`). The supported mechanism for registering service orchestrators and future capability slots — see [Capability registry](#capability-registry). |
| `service_orchestrator` | string        | —          | **Deprecated.** Back-compat alias for `capabilities.service`. Folded into `capabilities["service"]` at config load when `capabilities.service` is not already set. Use `[capabilities]` for new workspaces.                                   |
| `git_excludes`         | string[]      | `[]`       | Entries appended to every repo's `.git/info/exclude` on `winter ws init`. Not the workspace's own generated files — extensions declare those with [`[excludes]`](#extension-excludes).                                                        |

### `adopt_extensions` modes

| Value              | Behavior                                                                                                                                                                                                                         |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `winter` (default) | Process only standalone repos that have a `winter-ext.toml`. SKILL.md frontmatter is strictly validated. A repo with no manifest gets no `AGENTS.winter.md` bullet unless its workspace entry opts it in with `load` or `entry`. |
| `all`              | Process any standalone repo with a `skills/`, `agents/`, `.claude/skills/`, or `.claude/agents/` directory, manifest or not. Frontmatter validation downgrades from refuse to warn.                                              |
| `none`             | Skip extension processing entirely. Standalone repos are still cloned; no symlinks are created.                                                                                                                                  |

A repo entry's `extension = false` overrides all three modes: the repo is cloned and pinned but processed by nothing.
See [Extension role keys](#extension-role-keys-extension-load-entry).

## Port allocation

Four keys control how ports are assigned to feature environments. All are optional; the defaults keep workspaces on
clean 1000-port boundaries (4000–4979 with the defaults).

| Key                  | Type     | Default                                  | Meaning                                                                                                                                    |
| -------------------- | -------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `base_port`          | integer  | `4000`                                   | Start of this workspace's port band. Set a distinct value to separate co-located workspaces (e.g. `5000`, `6000`).                         |
| `ports_per_env`      | integer  | `20`                                     | Ports allocated per feature environment. Per-env port base = `base_port + index × ports_per_env`.                                          |
| `env_aliases`        | string[] | first 10 Greek letters (`alpha`…`kappa`) | Fixed-index env names. Each alias gets a stable, predictable index (1..N in list order). All other env names hash into the remaining band. |
| `envs_per_workspace` | integer  | `48`                                     | Maximum feature-env index (1..N). Must be `≥ len(env_aliases) + 2`; config load errors otherwise. Derives the hash band size.              |

**Validation invariant:** `envs_per_workspace ≥ len(env_aliases) + 2`. `winter doctor` checks this and warns on any
violation.

**Index 0 is reserved** and is never assigned to any environment. It is earmarked for a future single-slot "local"
environment — a pre-seeded shared dataset/area. The slot immediately after the aliases (`N+1`, default index 11) is also
reserved as a buffer between the fixed alias band and the hash band; this is why the invariant requires `+2` not `+1`.
With defaults, the total occupied band is `(48 + 1) × 20 = 980` ports (the band spans indices 0–48 inclusive, so
4000–4979).

**Index assignment** is persisted in `.winter/state.toml` (machine-local, gitignored — not a config file).
`winter ws init` allocates and records the index; `winter ws destroy` removes the entry. The read path loads the
recorded value; for pre-registry environments (created before this feature), it falls back to recomputing from the name.

## Env var bands

Your services need more than ports: database URLs, broker endpoints, feature flags, and sometimes a secret. Declare them
as **env var bands** and winter computes them per scope for `winter service up`, `winter service down`, and
`winter service status`, injecting them into the provider subprocess those actions start, so each environment gets its
own values with no static env file to keep in sync. A band value is either a string, supporting `${NAME}` and
`${NAME+N}` substitution (how a variable derives from that environment's own port base), or an inline table that sources
its value by running a command — for a secret held in Vault, AWS SSM, or any other store winter itself knows nothing
about, merging the keys of that command's output into scope when `format` is `"dotenv"` or `"json"`. `up` is the
operation that runs those commands; `down` and `status` substitute a placeholder for the key a command entry declares,
since teardown and health probing need only ports and names. What that placeholder does and does not cover is worth
reading before you rely on it — see the command-entry reference linked at the end of this section:

```toml
[env.workspace.vars]
SHARED_DB_PORT = "${WINTER_WORKSPACE_PORT_BASE+3}"   # shared workspace service

[env.feature.vars]
WEB_PORT     = "${WINTER_PORT_BASE+10}"              # 4030 in alpha, 4050 in beta…
DATABASE_URL = "postgresql://localhost:${SHARED_DB_PORT}/app_${WINTER_ENV}"
DB_PASSWORD  = { command = "vals get ref+vault://secret/data/myapp/db#/password" }

[env.alpha.vars]
WEB_PORT = "8421"   # alpha only — every other env keeps ${WINTER_PORT_BASE+10}
```

Which band you reach for depends on how far the value should travel:

| Band                   | Rendered for                                                                                                                                                              |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[env.workspace.vars]` | The `workspace` scope **and** every feature env — shared services every env talks to.                                                                                     |
| `[env.feature.vars]`   | Every feature env — the common case, with `${WINTER_PORT_BASE+N}` keeping each env's values distinct.                                                                     |
| `[env.<name>.vars]`    | Only the one feature env it names — an escape hatch when a single env must diverge, such as pointing at a fixed local endpoint while its siblings keep the derived value. |

For a feature env the bands layer lowest to highest — workspace, feature, then that env's own — with each layer winning
collisions against the ones below it. Run [`winter env <scope>`](/legacy/cli-reference/environment-runtime/#winter-env)
to print the computed values for an environment (or for `workspace`) and confirm what a band actually resolved to.
Winter just runs a command entry's command and captures its output — it depends on, bundles, and knows the name of no
particular secrets tool. [`winter env <scope>`](/legacy/cli-reference/environment-runtime/#winter-env) masks a command
entry by default, printing a placeholder instead of running it; pass `--resolve` to run it for real and print the
resolved value.

The canonical reference for the full precedence chain (including the `.winter/config.local.toml` overlay), the `${NAME}`
/ `${NAME+N}` token grammar, reserved band names, and the migration from the legacy `[env.vars]` table is
[`context/winter/cli/configuration/ports-and-environments.md#env-var-bands`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/configuration/ports-and-environments.md#env-var-bands);
command entries — fields, execution, and the per-operation gate — have their own reference at
[`context/winter/cli/configuration/command-env-entries.md`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/configuration/command-env-entries.md),
with one-line `command` recipes for common secrets-management tools at
[`context/winter/cli/configuration/command-entry-cookbook.md`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/configuration/command-entry-cookbook.md).

## `[[project_repository]]`

Repos cloned into `projects/` and worktreed into Greek-letter environment directories. Entries appear in CLI/TUI output
in declared order, so list high-priority repos first.

| Key             | Type     | Default                                         | Meaning                                                                                                                                                                                                  |
| --------------- | -------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `url`           | string   | — (required)                                    | Clone URL.                                                                                                                                                                                               |
| `name`          | string   | trailing path segment of `url`, `.git` stripped | Directory under `projects/` and the user-facing label everywhere.                                                                                                                                        |
| `main_branch`   | string   | top-level `main_branch`                         | Per-repo override of the main branch.                                                                                                                                                                    |
| `cmd`           | string[] | `[]`                                            | Commands run after clone and in every worktree (e.g. `["pnpm install"]`).                                                                                                                                |
| `pinned`        | bool     | `false`                                         | Track `origin/<main>`, skip feature branching, exclude from `push` by default.                                                                                                                           |
| `git_excludes`  | string[] | `[]`                                            | Per-repo excludes, merged with the workspace-wide list.                                                                                                                                                  |
| `extension`     | bool     | `true`                                          | `false` makes the repo data: cloned and pinned, but no extension feature sees it.                                                                                                                        |
| `load`          | string   | manifest `load`, else `"lazy"`                  | How its `AGENTS.winter.md` bullet is delivered: `"lazy"` or `"none"` (`"eager"` is refused for a project repo). Workspace entry > `winter-ext.toml` > repo-kind default.                                 |
| `entry`         | string[] | `index.md`, `AGENTS.md`, `context/index.md`     | Prioritized entry-point candidates; the first that exists is used. Same precedence as `load`.                                                                                                            |
| `nested`        | bool     | `false`                                         | `true` declares that the repo is itself a winter workspace, driven inside each environment's worktree of it. Project repos only — see [Nested workspaces](#nested-workspaces-nested-envs-inherit_local). |
| `envs`          | integer  | unset (nested keeps its own env settings)       | Usable feature environments the nested workspace holds, `>= 1`. Valid only with `nested = true`.                                                                                                         |
| `inherit_local` | string[] | `["git"]`                                       | Top-level keys or tables of the outer `config.local.toml` copied into the nested workspace's overlay. Valid only with `nested = true`; `[]` copies nothing.                                              |

```toml
[[project_repository]]
name = "app-web"
url = "git@github.com:org/app-web.git"
cmd = ["pnpm install"]

[[project_repository]]
name = "shared-tools"
url = "git@github.com:org/shared-tools.git"
pinned = true
```

### Nested workspaces (`nested`, `envs`, `inherit_local`)

A project repo that is itself a winter workspace sets `nested = true`. Winter worktrees it into each environment like
any other project repo, then initializes, reports on, and destroys the workspace inside that worktree.

```toml
[[project_repository]]
name = "lab"
url = "git@github.com:org/lab-workspace.git"
nested = true
envs = 3                                     # three usable nested environments
inherit_local = ["git", "tui"]               # outer overlay keys copied down; default ["git"]
cmd = ["<bootstrap the nested workspace's CLI>"]
```

- **`nested`** is valid only on a `[[project_repository]]`. `nested = true` on a `[[standalone_repository]]` is a config
  error, because a standalone is one checkout shared by the whole workspace rather than one per environment. A nested
  repo is never an extension, so `nested = true` together with `extension = true`, `load`, or `entry` is also an error.
- **`envs`** must be an integer `>= 1` and needs `nested = true`. Winter writes `env_aliases = []` and
  `envs_per_workspace = envs + 1` into the nested workspace's overlay. With it unset, winter writes neither key and the
  nested workspace keeps its own environment settings; removing it later leaves the last-written values in the nested
  `config.local.toml` until you delete them by hand.
- **`inherit_local`** is a list of non-empty top-level key names without a `.`, and needs `nested = true`.
  `[[project_repository]]` and `[[standalone_repository]]` are never copied, even when named.

An invalid `nested`, `envs`, or `inherit_local` fails config load. For how the delegation works and what to gitignore in
the nested repo, see [Nested Workspaces](/legacy/operations/nested-workspaces/).

## `[[standalone_repository]]`

Repos cloned at the workspace root (or a configured `path`), with no worktree and no feature branching. Used for winter
extensions and auxiliary repos.

| Key           | Type     | Default                                     | Meaning                                                                                                                                                                                                                                                                                         |
| ------------- | -------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `url`         | string   | — (required)                                | Clone URL.                                                                                                                                                                                                                                                                                      |
| `name`        | string   | derived from `url`                          | Repo name; default clone directory.                                                                                                                                                                                                                                                             |
| `path`        | string   | `name`                                      | Clone location, relative to the workspace root.                                                                                                                                                                                                                                                 |
| `main_branch` | string   | top-level `main_branch`                     | Per-repo override of the main branch used for integration tracking.                                                                                                                                                                                                                             |
| `ref`         | string   | —                                           | Pin the repo to a branch, tag, or commit. Absent → tracks default branch. A branch ref is a moving pin (advances on `ws update`); a tag or commit SHA is a frozen pin. `winter ws update --freeze` writes this key for you (see [`ws update`](/legacy/cli-reference/polyrepo-sync/#ws-update)). |
| `prefix`      | string   | from `winter-ext.toml`/name                 | Symlink-prefix override for an extension's skills/agents.                                                                                                                                                                                                                                       |
| `extension`   | bool     | `true`                                      | `false` makes the repo data: cloned and pinned, but no extension feature sees it.                                                                                                                                                                                                               |
| `load`        | string   | manifest `load`, else `"eager"`             | How its `AGENTS.winter.md` bullet is delivered: `"eager"`, `"lazy"`, or `"none"`. Workspace entry > `winter-ext.toml` > repo-kind default.                                                                                                                                                      |
| `entry`       | string[] | `index.md`, `AGENTS.md`, `context/index.md` | Prioritized entry-point candidates; the first that exists is used. Same precedence as `load`.                                                                                                                                                                                                   |

**Ref pinning and `.winter/config.lock`:** When `ref` is set, `winter ws init` resolves the ref to a commit SHA and
records the result in `.winter/config.lock`, which is committed to the workspace repo so the pin is reproducible across
machines. `winter ws pull` also advances branch (moving) pins and rewrites the lock; `winter ws update [repo]` is the
command for tag and commit (frozen) pins — the only way to re-resolve a frozen pin on demand. Commit the updated lock
file to make the resolved SHA visible as a reviewable diff. To pin every unpinned standalone to its current checkout in
one step, run [`winter ws update --freeze`](/legacy/cli-reference/polyrepo-sync/#freezing-the-workspace).

```toml
[[standalone_repository]]
name = "winter-service-tmux"
url = "git@github.com:paul-gross/winter-service-tmux.git"
path = ".winter/ext/service-tmux"

[[standalone_repository]]
name = "my-lib"
url = "git@github.com:org/my-lib.git"
ref = "v2.1.0"          # frozen at this tag's commit; update with `winter ws update my-lib`
```

### Extension role keys (`extension`, `load`, `entry`)

The workspace, not the repo, decides whether a repo acts as an extension and what it injects into the agent context.
These three optional keys work on both `[[project_repository]]` and `[[standalone_repository]]` entries and take
precedence over the repo's own `winter-ext.toml`: workspace entry > `winter-ext.toml` > repo-kind default (a standalone
is `eager`, a project repo is `lazy`).

- `extension = false` removes the repo from every extension feature at once — skills, agents, hooks, provision handlers,
  services, capabilities, `winter doctor`, `winter lint`, and `winter graph`. The clone is kept and still fetches,
  pulls, and pins. Anything an earlier `ws init` projected for it is retracted on the next run.
- `load` and `entry` govern context delivery only. Setting either on a repo with no `winter-ext.toml` opts it in to an
  `AGENTS.winter.md` bullet and nothing else, even under the default `adopt_extensions = "winter"`. `load = "none"`
  renders no bullet but leaves the other extension features in place.
- `entry` takes repo-relative paths. A path that is empty, absolute, or contains `..` fails config load.
- A repo declared as both a project and a standalone takes the standalone entry's `load` and `entry`; the project
  entry's fill whatever the standalone leaves unset.

```toml
[[standalone_repository]]
name = "team-handbook"
url = "git@github.com:org/team-handbook.git"
load = "lazy"                       # a manifest-less repo, opted in to a routing bullet
entry = ["docs/agents.md", "index.md"]

[[standalone_repository]]
name = "fixtures"
url = "git@github.com:org/fixtures.git"
extension = false                   # cloned and pinned, never treated as an extension
```

## `[keybindings]`

Remaps the `winter dashboard` keys. Every built-in (and plugin) dashboard action has a stable *action id*; an id with no
entry keeps its default.

| Key          | Type    | Default | Meaning                                                                            |
| ------------ | ------- | ------- | ---------------------------------------------------------------------------------- |
| `leader`     | string  | `"\\"`  | Key spec that `<leader>` expands to.                                               |
| `timeoutlen` | integer | `1000`  | Milliseconds to wait for the next key of a chord sequence (Neovim's `timeoutlen`). |

Action-id → key-spec entries live in the `[keybindings.bindings]` sub-table, with quoted ids so a dotted id stays a flat
key. Specs are Neovim-inspired — single keys, modifier chords (`<C-s>`), `<leader>` expansion, and multi-key sequences
(`gd`, `<leader>S`):

```toml
[keybindings]
timeoutlen = 400

[keybindings.bindings]
"workspace.refresh" = "<C-r>"
"worktree.open_detail" = "o"
"plugin.codediff" = "<leader>d"
```

The full action-id list and key-spec grammar are in the canonical reference below.

## Local overlay (`.winter/config.local.toml`)

Same schema as the shared config; keys override key by key. Most commonly it carries your git identity, which winter
applies to every repo it manages during `winter ws init`:

```toml
[git]
user.name = "Jane Doe"
user.email = "jane@example.com"
```

You can also declare additional `[[project_repository]]` / `[[standalone_repository]]` entries here that you don't want
committed to the shared config.

The agent model tables merge differently from other keys: see [Local overlay behavior](#local-overlay-behavior).

## Agent models: tiers, `[model_tiers]`, and `[agent_model_overrides]`

Every agent winter installs is rendered per harness (`claude`, `codex`, `opencode`) during `winter ws init`, and that
render bakes in the agent's model and reasoning effort. Two tables in `.winter/config.toml` change those choices for the
whole workspace without editing an extension's source. Changes take effect on the next `winter ws init`. Run
[`winter agents`](/legacy/cli-reference/diagnostics/#winter-agents) (or open the dashboard's Agent matrix screen) to see
the resolved model and effort for every agent and harness, and which layer won each cell.

### Tiers and code defaults

An agent declares a *tier* — `fable`, `opus`, `sonnet`, or `haiku`, most to least capable. Each tier has a built-in
model per harness, called the *code default*:

| Tier     | `claude` | `codex`         | `opencode`                    |
| -------- | -------- | --------------- | ----------------------------- |
| `fable`  | `fable`  | `gpt-6-astra`   | `anthropic/claude-fable-5-1`  |
| `opus`   | `opus`   | `gpt-6-sol`     | `anthropic/claude-opus-5-5`   |
| `sonnet` | `sonnet` | `gpt-5.6-terra` | `anthropic/claude-sonnet-5-5` |
| `haiku`  | `haiku`  | `gpt-6-luna`    | `anthropic/claude-haiku-4-5`  |

An agent's own source can also pin a model or effort for one harness in its `claude:`, `codex:`, or `opencode:` block.

### `[model_tiers]`

Remaps a tier's model for one or more harnesses across the whole workspace, and can define custom tier labels. A harness
you leave unmapped keeps its code default, so one tier can land on different providers per harness.

```toml
# .winter/config.toml

# Define a custom tier; agents and overrides can then say `big-thinker`.
[model_tiers.big-thinker]
claude = "claude-opus-5-5"
codex = "gpt-6-sol"
opencode = "anthropic/claude-opus-5-5"

# Remap one harness of a built-in tier; claude and codex keep their code defaults.
[model_tiers.haiku]
opencode = "anthropic/claude-haiku-4-5"
```

Harness keys must be `claude`, `codex`, or `opencode`, each mapped to a non-empty model id string, and a label needs at
least one. A custom tier with no mapping for a harness gets its agents skipped for that harness, with a warning from
`winter ws init` and `winter doctor`.

### `[agent_model_overrides]`

Retargets one agent's model and/or effort, keyed by canonical agent name (the `name:` in its definition, or the file
stem when absent). A value takes one of three forms:

| Form                    | Example                            | Applies to                          |
| ----------------------- | ---------------------------------- | ----------------------------------- |
| Tier string             | `"haiku"`                          | All harnesses                       |
| Per-vendor inline table | `{ claude = "haiku" }`             | Only the listed harnesses           |
| Per-vendor profile      | `{ claude = { effort = "high" } }` | Model, effort, or both, per harness |

```toml
# .winter/config.toml

[agent_model_overrides]
# Tier string: a built-in tier or a [model_tiers] label, applied to every harness.
reviewer = "haiku"

# Per-vendor inline table: a tier label or a concrete model id for just that harness.
developer = { claude = "opus" }
coder = { codex = "gpt-6-sol", opencode = "anthropic/claude-opus-5-5" }

# Per-vendor profile: set model, effort, or both. Effort-only keeps normal model resolution.
ice-carver = { claude = { model = "sonnet", effort = "high" }, codex = { effort = "max" } }
```

A bare tier string must be a known tier label, or config load fails. Values inside the per-vendor forms are not
validated as tiers: a string that is not a tier label is passed through as a concrete model id. A profile needs `model`
or `effort`, and `effort` is an opaque string handed to the harness. An override naming no installed agent is a warning,
not an error.

### Precedence

Later wins:

- **Model:** code default < `[model_tiers]` < agent definition < `[agent_model_overrides]`.
- **Effort:** agent definition < `[agent_model_overrides]`. Effort has no code default. When neither layer sets it,
  winter omits the field and the harness uses its own default, shown as "Inherited" in `winter agents`.

### Local overlay behavior

In `.winter/config.local.toml` these tables are replaced whole, never merged field by field:

- A `[model_tiers]` label in the local file replaces that whole label from the shared file, including its harness keys.
- An `[agent_model_overrides]` entry in the local file replaces that agent's whole shared entry, including nested vendor
  and profile fields.

Labels and agents the local file does not mention keep their shared values.

## Implicit workspace repo

The `workspace` repo is discovered implicitly — it is not declared in either file. Winter detects it from the filesystem
as the repo the CLI is invoked from.

## Capability registry

Winter routes capabilities (service orchestration and future slots) through a uniform registry. The workspace config's
`[capabilities]` table is the supported mechanism for binding capability slots to provider extensions:

```toml
# .winter/config.toml
[capabilities]
service = "winter-service-tmux"   # bind the `service` slot to this installed extension
```

Each key in `[capabilities]` is a slot name; the value is the name of an installed `[[standalone_repository]]` that
ships a `winter-ext.toml` declaring `[provides].<slot>`. The table merges through the local overlay key-by-key.

The only in-scope slot today is `service`. When exactly one installed extension declares `provides.service`, the binding
is implicit — no explicit `[capabilities]` entry is required. When two or more providers are installed, an explicit
`capabilities.service` entry resolves the ambiguity; `winter doctor` warns when the binding is ambiguous.

`winter capabilities` introspects the registry (read-only, always exits `0`). See the
[CLI reference → `winter capabilities`](/legacy/cli-reference/diagnostics/#winter-capabilities) entry for the command
surface.

### Deprecated: `service_orchestrator`

The legacy root key `service_orchestrator = "<extension-name>"` is still accepted as a back-compat alias. At config
load, when `capabilities.service` is not already set, the value of `service_orchestrator` is folded into
`capabilities["service"]` automatically, so existing configs continue to work without modification. Use `[capabilities]`
for new workspaces.

## Service orchestration

`winter service` owns a stable `up`/`down`/`status`/`restart`/`logs` interface and dispatches each call to the extension
bound to the `service` capability slot. To register an orchestrator, set `capabilities.service` in the `[capabilities]`
table in `.winter/config.toml`, and `provides.service` in the extension's `winter-ext.toml`:

```toml
# .winter/config.toml
[capabilities]
service = "winter-service-tmux"

# .winter/ext/service-tmux/winter-ext.toml  (inside the extension repo)
[provides]
service = "workflow/orchestrate"
```

With both in place, `winter service <action> <env>` resolves the orchestrator and runs its entrypoint. When the binding
is ambiguous (two providers, no explicit config entry), the command errors naming all candidates and the
`capabilities.service` config key.

The full implementer-facing contract (uniform argv rule, `WINTER_*` env vars per action, NDJSON wire format for `logs`,
idempotent backstop filters, and exit codes) lives in the canonical reference — see
[`context/winter/cli/usage/service.md#orchestrator-contract`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/usage/service.md#orchestrator-contract).

## Provision manifests

`winter provision` reads `[[provision.*]]` handler tables that declare the inline shell commands for provisioning an
environment. The same shape is accepted in two places: the workspace config (`.winter/config.toml`) and each installed
extension's `winter-ext.toml`. For the command and the readiness model, see
[Provisioning Environments](/legacy/operations/provisioning/).

There are three sub-target tables — `dependency`, `resource`, and `data`. Each is an array of handlers:

```toml
# .winter/config.toml
[[provision.dependency]]
scope = "feature-worktree"
apply = "uv sync"

[[provision.resource]]
scope             = "workspace"
apply             = ["createdb myapp", "psql myapp -f schema.sql"]
destroy           = "dropdb --if-exists myapp"
clean             = "rm -rf .cache/myapp-dump"
required_services = ["workspace/postgres"]

[[provision.data]]
scope             = "feature-environment"
apply             = "$WINTER_WORKSPACE_DIR/.winter/config/provision/seed.sh"
reset             = "$WINTER_WORKSPACE_DIR/.winter/config/provision/reseed.sh"
required_services = ["workspace/postgres"]
```

Extensions declare the same tables in their own `winter-ext.toml`; within a sub-target, workspace-config handlers run
before extension handlers at the same scope.

| Field               | Required | Purpose                                                                             |
| ------------------- | -------- | ----------------------------------------------------------------------------------- |
| `scope`             | yes      | Where the handler runs: `workspace`, `feature-environment`, or `feature-worktree`.  |
| `apply`             | yes      | The command(s) that bring this handler to its ready state.                          |
| `destroy`           | no       | The command(s) `--destroy` runs.                                                    |
| `reset`             | no       | The command(s) `--reset` runs.                                                      |
| `clean`             | no       | The command(s) `winter clean` runs to remove this handler's build output or caches. |
| `required_services` | no       | Services that must be running before the handler executes.                          |

This table is not exhaustive — it covers the fields every handler is likely to declare. `[[provision.*]]` also supports
`project` (pin a `feature-environment` handler to one repo worktree) and `name` (target a single entry individually via
`--name`, including on `winter clean`). Validation rules for every field — non-empty-string/list shape, which scopes
`required_services` and `project` are valid on, and the scope/working-directory contract — are owned by the canonical
field reference, not reproduced here:
[`context/winter/cli/configuration/provision.md`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/configuration/provision.md).

Unknown sub-target tables (e.g. `[[provision.custom]]`) and unknown per-entry keys (outside the canonical field list
linked above) are rejected. All handlers receive `WINTER_WORKSPACE_DIR` plus the extension-identity vars
(`WINTER_EXT_DIR`, `WINTER_EXT_PREFIX`, `WINTER_EXT_CONFIG_DIR`); `feature-environment` and `feature-worktree` handlers
additionally receive the `WINTER_ENV` / `WINTER_ENV_INDEX` / `WINTER_PORT_BASE` trio.

`winter doctor` validates every declared handler. The exhaustive reference — action vocabulary, NDJSON event schema, and
the full env-var contract — is
[`context/winter/cli/usage/provision.md`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/usage/provision.md).

## Extension manifests

Per-extension configuration lives in each extension's own `winter-ext.toml`, not in `config.toml`. See the
[Extensions](/legacy/extensions/) guides.

Key fields in `winter-ext.toml`:

| Key                         | Meaning                                                                                                                                                                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                      | Default symlink prefix when no override is set.                                                                                                                                                                                       |
| `prefix`                    | Optional shorter prefix; takes precedence over `name`.                                                                                                                                                                                |
| `skills_dir` / `agents_dir` | Explicit paths; override default discovery.                                                                                                                                                                                           |
| `doctor`                    | Executable emitting NDJSON probe events for `winter doctor`.                                                                                                                                                                          |
| `lint`                      | Executable(s) emitting NDJSON findings for `winter lint` (string or list).                                                                                                                                                            |
| `[provides]`                | Maps capability slot names to entrypoint paths (e.g. `service = "workflow/orchestrate"`). An extension declares here what it provides; the workspace binds it via `[capabilities]` (see [Capability registry](#capability-registry)). |
| `orchestrate_services`      | **Deprecated.** Back-compat alias for `provides.service`.                                                                                                                                                                             |
| `requires`                  | Other module names this one depends on; consumed by `winter graph`.                                                                                                                                                                   |
| `[excludes]`                | Workspace-root files and winter space kinds the extension generates, excluded locally on `winter ws init` (see [Extension excludes](#extension-excludes)).                                                                            |

### Extension excludes

An extension that writes machine-local files or generated artifacts at the workspace root declares them in an
`[excludes]` table in its `winter-ext.toml`, so adopters have nothing to ignore by hand:

```toml
[excludes]
paths       = ["/.winter/process-compose/"]
space_kinds = ["scores", "manifests"]
```

Both fields are optional lists of non-empty strings: `paths` holds workspace-root-relative Git ignore patterns, and
`space_kinds` holds names accepted by [`winter space`](/legacy/cli-reference/diagnostics/#winter-space), each followed
through the effective `[space]` configuration.

`winter ws init` writes these rules into the extension's own managed block of the workspace repository's exclude file
(`.git/info/exclude`) — never the tracked `.gitignore`, which winter does not touch. This is distinct from the
workspace-level `git_excludes` key above, which an operator sets in `config.toml` and which winter appends to every
*repo's* exclude file.

A malformed `[excludes]` table, field type, or entry fails `winter ws init` with an error naming the extension and the
offending value; nothing from that declaration is partially applied. For the accepted pattern forms, how space kinds
resolve, and when the block is updated or removed, see
[`context/winter/cli/configuration/extensions.md`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/configuration/extensions.md#declaring-excludes).

### Extension hooks

Lifecycle hooks are declared in a `[hooks]` table inside `winter-ext.toml`:

```toml
[hooks]
on_env_init            = "./hooks/init.sh"
on_env_destroy         = "./hooks/destroy.sh"
on_workspace_reconcile = "./hooks/workspace-reconcile.sh"
```

All hook paths are relative to the extension directory. Winter resolves them against the extension root.

#### `on_env_init` and `on_env_destroy`

`on_env_init` fires after `winter ws init <env>` creates every per-repo worktree and seeds `.winter.env`.
`on_env_destroy` fires before `winter ws destroy <env>` removes any worktree. Use them to provision and release
per-environment state — tmux sessions, databases, watchers.

The hook script runs with **cwd at the env root** (`<workspace>/<env>/`) and receives:

| Var                    | Meaning                                                                                                                    |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `WINTER_WORKSPACE_DIR` | Absolute path to the workspace root.                                                                                       |
| `WINTER_EXT_DIR`       | Absolute path to this extension's clone.                                                                                   |
| `WINTER_EXT_PREFIX`    | The resolved symlink prefix for this extension.                                                                            |
| `WINTER_ENV`           | The env name (`alpha`, `beta`, …).                                                                                         |
| `WINTER_ENV_INDEX`     | The persisted port-offset index for this env (alias envs get fixed slots 1..N; ad-hoc names hash into the remainder band). |
| `WINTER_PORT_BASE`     | `base_port + ports_per_env × WINTER_ENV_INDEX` (defaults: `4000 + 20 × index`).                                            |

#### `on_workspace_reconcile`

`on_workspace_reconcile` fires **once per workspace-level reconcile**: `winter ws init` (no target) and
`winter ws init --all`.

Firing order: after standalone/extension repos are reconciled (so the extension exists on disk); for `--all`, before the
per-env loop begins.

The hook script runs with **cwd at the workspace root** and receives only the workspace trio:

| Var                    | Meaning                                         |
| ---------------------- | ----------------------------------------------- |
| `WINTER_WORKSPACE_DIR` | Absolute path to the workspace root.            |
| `WINTER_EXT_DIR`       | Absolute path to this extension's clone.        |
| `WINTER_EXT_PREFIX`    | The resolved symlink prefix for this extension. |

`WINTER_ENV`, `WINTER_ENV_INDEX`, and `WINTER_PORT_BASE` are deliberately absent — this hook is not scoped to any
feature environment.

Use `on_workspace_reconcile` for one-time workspace-level setup that should re-run whenever the workspace is
re-reconciled: writing workspace-level config or reference files, registering the extension with an external tool, or
regenerating derived artifacts the whole workspace shares.

Failure semantics follow the same per-extension boolean aggregation as the env hooks.

:::note[Canonical source]

Full configuration reference for agents:
[`context/winter/cli/configuration/index.md`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/configuration/index.md).

:::
