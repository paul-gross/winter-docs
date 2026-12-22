---
banner:
  content: This page describes the legacy Python workspace CLI. For the current one, see Winter Workspace.
title: CLI Reference
description: Command reference for the winter CLI, organized by functional area.
---

The `winter` command manages the workspace across all repositories. Install it from the workspace root with
`./tools/winter-cli/install.sh`; the wrapper auto-discovers the workspace by searching upward for
`.winter/config.toml` + `tools/winter-cli/`.

:::tip

To run an in-development copy of the CLI from a feature worktree without reinstalling, prefix any command with
`--winter=PATH` (must be the first argument), e.g. `winter --winter=./alpha/winter ws status`.

:::

Most commands accept `--json` for machine-readable output. Root flags (`--version`, `--help`) and the `--winter` dev
flag are in the [Global Reference](/legacy/cli-reference/global-reference/). For the configuration file these commands
read, see the **[config.toml Reference](/legacy/cli-reference/config/)**.

## Command families

Choose the area that matches your task:

| Area                                                                 | Commands                                                                                                                                                    | Use when…                                                                                                                                                    |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Workspace lifecycle](/legacy/cli-reference/workspace-lifecycle/)    | `ws init`, `ws list`, `ws status`, `ws diff`, `ws destroy`, `ws prune`, `ws worktrees`, `ws index`, `ws fingerprint`, `ws checkout`, `ws reset`, `ws clean` | Creating, inspecting, adopting, restoring, and tearing down feature environments and worktrees.                                                              |
| [Polyrepo synchronization](/legacy/cli-reference/polyrepo-sync/)     | `ws fetch`, `ws pull`, `ws merge`, `ws push`, `ws connect`, `ws disconnect`, `ws update`                                                                    | Keeping worktrees in sync with upstream branches.                                                                                                            |
| [Repository & extension management](/legacy/cli-reference/repo-ext/) | `winter repo`, `winter ext`                                                                                                                                 | Adding project repos, scaffolding or verifying extensions.                                                                                                   |
| [Environment runtime](/legacy/cli-reference/environment-runtime/)    | `winter service`, `winter env`, `winter provision`, `winter clean`                                                                                          | Starting services, inspecting a scope's runtime environment, provisioning dependencies, and resetting disposable build artifacts for handover.               |
| [Diagnostics & introspection](/legacy/cli-reference/diagnostics/)    | `winter doctor`, `winter lint`, `winter agents`, `winter graph`, `winter capabilities`, `winter space`                                                      | Validating health, linting conventions, resolving agent model/effort assignments, inspecting the module graph, and resolving generated-artifact directories. |
| [Dashboard](/legacy/cli-reference/dashboard/)                        | `winter dashboard`                                                                                                                                          | Launching the interactive TUI.                                                                                                                               |
| [Global reference](/legacy/cli-reference/global-reference/)          | `--version`, `--help`, `--winter`, `--json`                                                                                                                 | Root flags that apply to every command.                                                                                                                      |
| [config.toml reference](/legacy/cli-reference/config/)               | All config keys                                                                                                                                             | Config file schema, port allocation, provision manifests, extension manifests.                                                                               |

:::note[Canonical source]

Agent-facing references:
[`context/winter/cli/index.md`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/index.md)
(command hub, routing to per-topic `usage/` files),
[`context/winter/cli/setup.md`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/setup.md)
(install) and
[`context/winter/cli/configuration/index.md`](https://github.com/c5xlabs/winter-workspace/blob/python-cli/context/winter/cli/configuration/index.md)
(configuration hub).

:::
