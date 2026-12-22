---
title: Moving from the Python CLI
description: How the commands and configuration of the Python CLI map to Winter Workspace.
---

Winter Workspace replaces the Python CLI, which you used as `winter ws`, `winter service` and so on. The ideas are the
same: a workspace, feature environments, source checkouts and extensions. The commands are regrouped, and the service
providers that used to be extensions are now built in.

:::caution

Winter Workspace is a release candidate. Try it on a copy of your workspace first, and read
[the limits of this version](#limits-of-010-rc1).

:::

## Commands

| Python CLI                     | Winter Workspace                     |
| ------------------------------ | ------------------------------------ |
| `winter ws init`               | `winter workspace setup`             |
| `winter ws init alpha`         | `winter workspace env create alpha`  |
| `winter ws init --all`         | `winter workspace setup --all`       |
| `winter ws destroy alpha`      | `winter workspace env destroy alpha` |
| `winter ws status`             | `winter workspace status`            |
| `winter ws fetch`              | `winter workspace fetch`             |
| `winter ws pull`               | `winter workspace pull`              |
| `winter ws push`               | `winter workspace push`              |
| `winter ws connect`            | `winter workspace connect`           |
| `winter ws checkout`           | `winter workspace checkout`          |
| `winter ws worktrees`          | `winter workspace inspect worktrees` |
| `winter ws update`             | `winter workspace standalone update` |
| `winter ws update --freeze`    | `winter workspace standalone freeze` |
| `winter provision alpha`       | `winter workspace provision alpha`   |
| `winter service up alpha`      | `winter workspace service up alpha`  |
| `winter env alpha`             | `winter workspace env export alpha`  |
| `winter doctor`, `winter lint` | `winter workspace doctor`, `… lint`  |
| `winter dashboard`             | `winter workspace dashboard`         |

`winter workspace init` now creates a new workspace. It isn't the command that sets up an existing one.

Options changed too, so read a command's [reference page](/workspace/reference/) before you update a script.

## Configuration

Pin the version in `.winter/config.toml`:

```toml
[versions]
workspace = "0.1.0-rc.1"
```

Then replace the settings that Winter Workspace refuses:

| Remove                                 | Use instead                                                                 |
| -------------------------------------- | --------------------------------------------------------------------------- |
| `service_orchestrator`, `capabilities` | A file at `.winter/config/service-<backend>/config.toml`, which turns it on |
| `[[service]]` in `.winter/config.toml` | `[[service]]` in the provider's own file                                    |
| `session_prefix`                       | `service_prefix`                                                            |
| `[env.vars]`                           | `[env.feature.vars]` and `[env.workspace.vars]`                             |

Rename each `.winter/config/winter-service-<backend>/` directory to `.winter/config/service-<backend>/`, and remove the
`winter-service-*` extensions. [Services](/workspace/services/) describes the built-in providers.

## Using both

While you move, `enable-legacy-winter = true` at the top of `.winter/config.toml` lets `winter` pass the old commands to
the Python CLI, if you still have it installed. The [Python CLI's documentation](/legacy/getting-started/) stays
available.

## Limits of 0.1.0-rc.1

- Services under process-compose don't start unless the Python CLI is still available through `enable-legacy-winter`,
  and tmux makes the same call. Docker isn't affected.
- `setup` won't clone a missing standalone repository into a path under `.winter/`, such as `.winter/ext/github`.
  Checkouts that are already there keep working. For a new clone, leave out `path`.
- Terminal dashboard plugins written in Python don't run.
