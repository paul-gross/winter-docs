---
banner:
  content: This page describes the legacy Python workspace CLI. For the current one, see Winter Workspace.
title: Diagnostics & Introspection
description: Commands for validating workspace health, linting conventions, and inspecting agent model resolution, the module dependency graph, capability registry, and generated-artifact directories.
---

Commands for diagnosing workspace health, linting convention compliance, and introspecting agent model/effort
resolution, the module graph, capability bindings, and where generated artifacts are written. These commands are
read-only or report-only — they do not modify workspace state.

## `winter doctor`

Run preflight checks across core probes, the optional workspace probe, and each extension's declared probes. Exit `0`
unless something fails (warnings allowed).

```bash
winter doctor [--json]
```

```bash
winter doctor
```

## `winter lint`

Run winter-ecosystem *convention* checks — path notation, agent frontmatter, module boundaries — as opposed to
`winter doctor`, which checks workspace health. `winter lint` is a dispatcher: it runs the built-in core checks bundled
with the CLI plus lint scripts contributed by installed extensions (and an optional workspace-level one) over the
selected scope, and aggregates `pass` / `warn` / `fail` findings with `file:line`. The core checks always run; the
contributed checks live in the extensions and workspace. Exit `0` unless something fails (warnings allowed).

```bash
winter lint            # the feature env you're in (every env, if outside one)
winter lint <repo>     # one project repo (its source checkout)
winter lint <env>      # every project worktree in a feature env
winter lint --all      # every env's project worktrees
winter lint --changed  # only the dirty / un-pushed files in the current repo
winter lint --json     # NDJSON event stream
```

Lint targets the project repos developed in feature environments — not the workspace root or the standalone extension
clones.

## `winter agents`

Read-only introspection of agent model/effort resolution — the same resolution `winter ws init` bakes into every
rendered agent file. Prints, per installed agent x harness (`claude`, `codex`, `opencode`), the resolved model and
effort and which layer won it, plus colored tables showing the built-in defaults and any
[`[model_tiers]`](/legacy/cli-reference/config/#model_tiers) remaps. An
[`[agent_model_overrides]`](/legacy/cli-reference/config/#agent_model_overrides) entry that matches no installed agent
is reported as a warning. Use it to see why an agent is running a model you didn't expect. A cell that fails to resolve
is reported in place, so the command exits `0`; only a config load error exits `1`. `winter doctor`'s agent probes are
what flag drift.

```bash
winter agents           # human-readable colored tables
winter agents --json    # the same data as one JSON document
```

See
[`context/winter/cli/usage/agents.md`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/usage/agents.md)
for the table layout, the layer legend, and the `--json` schema.

## `winter graph`

Print the module dependency graph declared in each installed extension's `winter-ext.toml` `requires` field. Every
installed module that ships a `winter-ext.toml` becomes a node; its `requires` list becomes its edges. A read-only data
command with a stable JSON contract; lint checks consume it via `$WINTER_CLI graph --json` to reason about dependencies
without re-parsing manifests.

```bash
winter graph            # human-readable `module → deps` listing
winter graph --json     # {module: [requires...]} adjacency map
```

## `winter capabilities`

Read-only introspection of the capability registry. Lists every known slot, which extension is bound to it, how the
binding was determined (explicit, implicit, ambiguous, or invalid), and whether each candidate's entrypoint file
resolves on disk. Always exits `0` — misconfiguration is reported here; `winter doctor` is what fails on it.

```bash
winter capabilities           # human-readable per-slot binding listing
winter capabilities --json    # JSON array, one object per known slot
```

See [config.toml Reference → Capability registry](/legacy/cli-reference/config/#capability-registry) for the config keys
and resolution rules.

## `winter space`

Resolve the absolute directory a **winter space** *kind* points at, and print it. Pure and read-only: it reads the
`[space]` table in `.winter/config.toml` and prints a path — it creates no directory, writes nothing, and never touches
git. The winter space is where winter and its extensions write generated artifacts (harness scores, review manifests,
workflow session docs, logs, and the like) as opposed to repo deliverables.

```bash
winter space scores      # -> <workspace>/.winter/scores (default, unless overridden)
```

*kind* is an extension-defined bucket name — a single name starting with a letter or digit, then letters, digits, `.`,
`_`, or `-`, never a path (see
[`context/winter/cli/usage/space.md`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/usage/space.md))
— so a consuming skill can read the resolved directory instead of hardcoding an artifact path. With no `[space]`
configuration the root defaults to the workspace-relative `.winter`, and both the root and any individual kind are
overridable — see
[`context/winter/cli/configuration/space.md`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/configuration/space.md)
for the table and override rules. Exits `0` with the directory on stdout, or `1` — with nothing written to stdout — when
*kind* is malformed or the config cannot be resolved.

The command itself never ignores the directory. When a kind resolves inside the workspace, it is excluded automatically
on `winter ws init` if the owning extension declares it under `[excludes] space_kinds` in its `winter-ext.toml` (see
[Extension excludes](/legacy/cli-reference/config/#extension-excludes)); otherwise add the ignore entry yourself.
