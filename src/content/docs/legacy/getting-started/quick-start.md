---
banner:
  content: This page describes the legacy Python workspace CLI. For the current one, see Winter Workspace.
title: Quick Start
description: Install winter, bootstrap a workspace, create your first feature environment, and run a service.
---

This walkthrough takes you from nothing to a running service in a feature environment. It assumes you have a workspace
repo (a directory with a `.winter/config.toml` and the winter CLI under `tools/winter-cli/`) — for example a copy of the
[`python-cli` branch](https://github.com/c5xlabs/winter-workspace/tree/python-cli) of `c5xlabs/winter-workspace`, which
is where the Python CLI is kept:

```bash
git clone --branch python-cli https://github.com/c5xlabs/winter-workspace.git my-workspace
```

In a fork, `context/winter/` is inherited from upstream and arrives with each framework update — don't edit it there.
Everything else under `context/` is yours; `context/project/` is the slot extensions read from. See
[Inherited docs at the workspace root](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/workspace-layout.md#inherited-docs-at-the-workspace-root).

## Prerequisites

- **git**
- **[uv](https://docs.astral.sh/uv/) 0.13** — the `winter` wrapper runs the CLI through it, so no manual virtualenv
  setup is needed.
- **tmux** — only if you use the service-orchestration extension.

See the
[canonical CLI setup reference](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/setup.md)
for installation requirements and bootstrap details.

## 1. Install the CLI

From the workspace root:

```bash
./tools/winter-cli/install.sh
```

This copies a `winter` wrapper into `~/.local/bin/`. The wrapper auto-discovers the workspace root by searching upward
for `.winter/config.toml` + `tools/winter-cli/`, so you can run `winter` from anywhere inside the workspace.

A fresh copy has no `.winter/config.toml` yet. Create it once, from the workspace root:

```bash
winter init
```

Confirm everything is wired up:

```bash
winter doctor
```

`doctor` reports `pass` / `warn` / `fail` across core checks (git, Python, config parses, repos present) plus any probes
contributed by installed extensions.

## 2. Declare your repositories

Workspace configuration lives in `.winter/config.toml`. Each project repository is one `[[project_repository]]` block:

```toml
main_branch = "main"

[[project_repository]]
name = "app-web"
url = "git@github.com:your-org/app-web.git"
cmd = ["pnpm install"]        # run after clone and in every worktree

[[project_repository]]
name = "app-api"
url = "git@github.com:your-org/app-api.git"
```

Per-user settings (your git identity) go in the gitignored overlay `.winter/config.local.toml`. See the
[config.toml reference](/legacy/cli-reference/config/) for every config key.

:::tip

If you are starting a brand-new workspace, the `/ws-setup` skill walks you through this configuration interactively.

:::

## 3. Bootstrap the workspace

Clone every declared repository into `projects/`:

```bash
winter ws init
```

This is idempotent — re-run it any time after changing the config. It clones missing repos, applies your git identity,
runs each repo's `cmd` list, and installs extensions.

## 4. Create your first feature environment

Feature environments are named after Greek letters. Create `alpha`:

```bash
winter ws init alpha
```

This adds a worktree of every project repo under `alpha/`, all on a branch named `alpha`, and seeds the environment with
a private block of ports. With default config, alpha (index 1) gets port base 4020, beta (2) gets 4040, and so on — each
env's services derive their ports from `WINTER_PORT_BASE` in `.winter.env`. Your code now lives at `alpha/app-web/`,
`alpha/app-api/`, and so on.

:::caution

Never edit the source checkouts under `projects/` directly — they stay on the main branch. All work happens in a feature
environment's worktrees.

:::

## 5. Provision the environment

`winter ws init` is structural — it makes the worktrees but does not install dependencies or create databases. Bring the
environment to a working state with:

```bash
winter provision alpha
```

This runs the readiness lifecycle — `dependency` → `resource` → `data` — using `[[provision.*]]` handlers declared in
your config and extensions: install dependencies, create resources (databases, queues, buckets), and load seed data.
It's idempotent, so re-run it any time after pulling new migrations or adding a dependency. See
[Provisioning Environments](/legacy/operations/provisioning/) for the full model.

## 6. Run a service

With the [service-orchestration extension](/legacy/extensions/) installed, each environment gets `up` / `down` /
`status` / `restart` scripts that launch your services in a per-environment tmux session:

```bash
cd alpha
./up              # start the environment's services
./status          # see what's running
./restart <svc>   # bounce one wedged service, leaving the rest up
./down            # stop them cleanly
```

Because each environment has its own port block, you can run `alpha` and `beta` side by side without collisions.

## 7. Ship your work

Commit per repo with plain git inside each worktree, then push the whole environment to its tracked upstreams:

```bash
winter ws push alpha
```

:::note

Pinned repos (those tracking `origin/<main>` directly) are **excluded from `push` by default**. If `winter ws push`
reports `pinned repo(s) with commits skipped`, re-run with `--include-pinned`. See
[Pinned repos](/legacy/operations/polyrepo-git/#pinned-repos).

:::

## Next steps

- **[Operations](/legacy/operations/)** — the full model for environments, polyrepo git, and services.
- **[CLI Reference](/legacy/cli-reference/)** — every `winter` subcommand.
- **[Glossary](/legacy/getting-started/glossary/)** — the terms used throughout these docs.
