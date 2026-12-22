---
title: config.toml
description: Every setting in a workspace's .winter/config.toml.
---

`.winter/config.toml` defines the workspace and is committed. `.winter/config.local.toml` holds your own overrides, with
the same keys. A table of environment variables there replaces the shared table of the same name as a whole.

## General

| Key                  | Default            | Meaning                                                                       |
| -------------------- | ------------------ | ----------------------------------------------------------------------------- |
| `main_branch`        | `"main"`           | Main branch of any repository that doesn't set its own                        |
| `service_prefix`     | `"winter"`         | Start of the names of containers and sessions; make it unique on your machine |
| `prefix`             | `"ws"`             | Prefix of the workspace's own skills                                          |
| `skills_dir`         | `"skills"`         | Directory of the workspace's own skills                                       |
| `adopt_extensions`   | `"winter"`         | Which repositories are installed as extensions: `none`, `winter` or `all`     |
| `git_excludes`       | `[]`               | Patterns git ignores in every repository, without touching their `.gitignore` |
| `base_port`          | `4000`             | First port of the workspace                                                   |
| `ports_per_env`      | `20`               | Ports in each environment's block                                             |
| `envs_per_workspace` | `48`               | Number of blocks; at least two more than the number of aliases                |
| `env_aliases`        | `alpha` to `kappa` | Names with fixed port blocks, in order                                        |

An environment's ports start at `base_port` plus its index times `ports_per_env`. The aliases are numbered from 1.

## Versions

```toml
[versions]
workspace = "0.1.0-rc.1"
```

The version of Winter Workspace that `winter` runs here. Select `hub` and `runner` in a `.winterrc` instead. See
[Choose versions](/winter/versions/).

## Repositories

```toml
[[project_repository]]
name = "api"
url = "https://github.com/you/api.git"
main_branch = "main"
cmd = ["npm ci"]

[[standalone_repository]]
name = "winter-github"
url = "https://github.com/c5xlabs/winter-github.git"
ref = "master"
```

| Key             | For        | Meaning                                                                                    |
| --------------- | ---------- | ------------------------------------------------------------------------------------------ |
| `url`           | Both       | Where to clone from                                                                        |
| `name`          | Both       | Directory name; set it if `[provision]` refers to the repository                           |
| `main_branch`   | Both       | Overrides the workspace's `main_branch`                                                    |
| `git_excludes`  | Both       | Ignore patterns for this repository                                                        |
| `cmd`           | Both       | Commands run after each checkout is set up; make them safe to repeat                       |
| `extension`     | Both       | `false` stops it from being installed as an extension                                      |
| `load`          | Both       | How agents see the extension: `eager`, `lazy` or `none`                                    |
| `entry`         | Both       | List of pages agents may start from, such as `["index.md"]`; the first that exists is used |
| `pinned`        | Project    | Follow the main branch, and leave it out of feature work                                   |
| `nested`        | Project    | The repository is a workspace itself                                                       |
| `envs`          | Project    | Number of environments a nested workspace may have                                         |
| `inherit_local` | Project    | Local settings to copy into a nested workspace                                             |
| `ref`           | Standalone | Branch, tag or commit to pin to                                                            |
| `path`          | Standalone | Where to clone it, relative to the workspace root                                          |
| `prefix`        | Standalone | Overrides the extension's prefix                                                           |
| `config_dir`    | Standalone | Where the extension's configuration is kept                                                |

[`repo add`](/workspace/reference/repo/add/) writes these entries for you.

## Provisioning

`[[provision.dependency]]`, `[[provision.resource]]` and `[[provision.data]]` each declare a handler, with the keys
`name`, `scope`, `project`, `apply`, `destroy`, `reset`, `clean` and `required_services`.
[Provisioning](/workspace/provisioning/) explains them.

## Environment variables

```toml
[env.workspace.vars]
DB_PORT = "${WINTER_WORKSPACE_PORT_BASE+0}"

[env.feature.vars]
API_PORT = "${WINTER_PORT_BASE+0}"
API_TOKEN = { command = "pass show dev/api-token" }

[env.alpha.vars]
LOG_LEVEL = "debug"
```

`workspace` applies to shared services, `feature` to every environment, and a name to that environment alone. A value is
text, or a table with `command` to use a command's output. That table also takes `shell`, `format` (`raw`, `dotenv` or
`json`) and, to set several variables from one command, `exports`.

## Artifact directories

```toml
[space]
root = ".winter"

[space.kinds]
research = "notes/research"
```

Where skills and scripts keep what they produce. `winter workspace inspect path research` prints the directory of a
kind, which is `<root>/<kind>` unless `kinds` maps it. `root` is `.winter` by default.

## Git identity

```toml
[git.user]
name = "Your Name"
email = "you@example.com"
```

Set in every checkout. This usually belongs in `config.local.toml`.

## Agents

| Table                     | Meaning                                  |
| ------------------------- | ---------------------------------------- |
| `[model_tiers]`           | The model each tier means, for each tool |
| `[agent_model_overrides]` | The model and effort of one agent        |

## Checks

| Key                                       | Default | Meaning                                           |
| ----------------------------------------- | ------- | ------------------------------------------------- |
| `doctor`                                  |         | Your own script for `winter workspace doctor`     |
| `lint`, or `[lint] scripts`               |         | Your own scripts for `winter workspace lint`      |
| `[lint.ignore]`                           |         | Findings to leave out                             |
| `[core_checks.file_size] injected_bytes`  | `6000`  | Size limit for files that agents always load      |
| `[core_checks.file_size] reference_bytes` | `12000` | Size limit for files that agents load when needed |

## Dashboard

| Key                                   | Default | Meaning                                               |
| ------------------------------------- | ------- | ----------------------------------------------------- |
| `[tui.dashboard] layout`              | `auto`  | `auto`, `repos-as-columns`, `repos-as-rows` or `list` |
| `[tui.dashboard] winter_fps`          | `60`    | Frame rate of the Winter screen, 1 to 120             |
| `[tui.dashboard] standalone_max_rows` | `11`    | Rows shown for standalone repositories                |
| `[keybindings] leader`                | `\`     | Key that starts a shortcut sequence                   |
| `[keybindings] timeoutlen`            | `1000`  | How long to wait for the next key, in milliseconds    |
| `[keybindings] bindings`              |         | Your own shortcuts                                    |

## Settings that were removed

Winter Workspace refuses to load a file that has `service_orchestrator`, `session_prefix`, `capabilities`, `[[service]]`
or `[env.vars]`. [Moving from the Python CLI](/workspace/migrating/) says what replaces them.
