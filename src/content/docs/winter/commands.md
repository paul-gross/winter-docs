---
title: Commands
description: Every winter command, what it changes, and the options that go before it.
---

`<role>` is `workspace`, `hub` or `runner`. `<version>` is exact, such as `0.1.0` or `0.1.0-rc.1`.
`winter <command>
--help` prints a command's arguments.

## Run a component

| Command                                 | What it does                                            |
| --------------------------------------- | ------------------------------------------------------- |
| `winter workspace [args]`               | Runs the selected Winter Workspace                      |
| `winter hub [args]`                     | Runs the selected Winter Fleet Hub client               |
| `winter runner [args]`                  | Runs the selected Winter Fleet Runner client            |
| `winter run <role> <version> -- [args]` | Runs exactly that release, once, and saves no selection |

## Install and select

| Command                             | What it does                                                                      | Changes           |
| ----------------------------------- | --------------------------------------------------------------------------------- | ----------------- |
| `winter install`                    | Installs every version selected here                                              | The cache         |
| `winter install <role>`             | Installs the role's selected version, or the latest stable release if it has none | The cache         |
| `winter install <role> <version>`   | Installs that release; `latest` means the latest stable one                       | The cache         |
| `winter use <role> <version>`       | Installs the release if needed and makes it your default; `latest` works here too | Cache and default |
| `winter use <role> --clear`         | Removes your default                                                              | Your default      |
| `winter update [<role>]`            | Moves your defaults to the latest stable releases; `--check` only reports         | Cache and default |
| `winter uninstall <role> <version>` | Removes an installed release, unless it is selected here or is your default       | The cache         |

## Inspect

| Command                          | What it does                                                             |
| -------------------------------- | ------------------------------------------------------------------------ |
| `winter current`                 | Shows the version each role would run here and the file that selected it |
| `winter which <role>`            | Prints the path of the program that would run                            |
| `winter list [<role>]`           | Lists the installed versions                                             |
| `winter list <role> --available` | Lists the releases published for this machine                            |

`current`, `which` and `list` without `--available` work offline.

## Options

These go before the command. After it, they belong to the component.

| Option            | Effect                                                |
| ----------------- | ----------------------------------------------------- |
| `-v`, `--verbose` | Reports what the launcher selected and ran, on stderr |
| `--offline`       | Contacts no release source                            |
| `-h`, `--help`    | Prints help                                           |
| `-V`, `--version` | Prints the launcher's version                         |

## Legacy commands

Commands such as `winter ws` and `winter service` belong to the [Python CLI](/legacy/getting-started/). The launcher
passes them on only in a workspace whose `.winter/config.toml` has `enable-legacy-winter = true`.
