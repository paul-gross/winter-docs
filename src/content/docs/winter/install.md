---
title: Install winter
description: Install the winter launcher on Linux or macOS, then install the components you need.
---

`winter` is one self-contained program for Linux and macOS. Winter Workspace needs macOS 15 or newer.

## Install the launcher

On Linux, x86_64:

```sh
mkdir -p ~/.local/bin
curl -fsSL https://github.com/c5xlabs/winter/releases/latest/download/winter-x86_64-unknown-linux-musl.tar.xz |
	tar -xJ -C ~/.local/bin --strip-components=1 winter-x86_64-unknown-linux-musl/winter
winter --version
```

On another system, put its target in both places in the command:

| System               | Target                       |
| -------------------- | ---------------------------- |
| Linux, x86_64        | `x86_64-unknown-linux-musl`  |
| Linux, ARM64         | `aarch64-unknown-linux-musl` |
| macOS, Apple silicon | `aarch64-apple-darwin`       |
| macOS, Intel         | `x86_64-apple-darwin`        |

If your shell can't find `winter`, add `~/.local/bin` to your `PATH`.

To upgrade the launcher itself, run the same command again. `winter update` upgrades components, not the launcher.

## Install Winter Workspace

Winter Workspace has no stable release yet, so name the version:

```sh
winter use workspace 0.1.0-rc.1
winter workspace --version
```

`winter use` installs the release and makes it your default.

## Install the Fleet clients

`winter install hub <version>` and `winter install runner <version>` fetch the Fleet clients.
[Winter Fleet's quick start](/fleet/quick-start/#install-the-clients) shows how to select the versions, and sets up the
services they talk to.

## Uninstall

`winter uninstall <role> <version>` removes one installed release. To remove everything, delete the program,
`~/.config/winter` and `~/.cache/winter`.
