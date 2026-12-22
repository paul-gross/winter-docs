---
title: Choose versions
description: How winter decides which version of a component runs, and how to pin one.
---

`winter` picks a version for each role separately, from the first of these that names one:

1. **A workspace pin**, for `workspace` only: `[versions]` in the workspace's `.winter/config.toml`
2. **A directory selection**: `[versions]` in the nearest `.winterrc`, in the current directory or above it
3. **Your default**: `[versions]` in `~/.config/winter/config.toml`

A `hub` or `runner` entry in `.winter/config.toml` is ignored. Pin those in a `.winterrc` at the root of the workspace.

All three files use the same table, and a version is always exact:

```toml
[versions]
workspace = "0.1.0-rc.1"
```

## See what would run

```sh
winter current
```

For each role this shows the version that would run here, the file that selected it, and whether it is installed. It
works offline and changes nothing. `winter which workspace` prints the path of the program itself.

## Set your default

```sh
winter use workspace 0.1.0-rc.1   # an exact version
winter use workspace latest       # the latest stable release, saved as its exact version
winter use workspace --clear      # no default
```

`winter use` changes only your own configuration. If a workspace pin or a `.winterrc` still selects another version
here, it says so.

## Pin a workspace

`winter workspace init` pins Winter Workspace for you. To move a workspace to another version, edit `[versions]` in its
`.winter/config.toml` and commit the change. Everyone who pulls it then runs the new version, and `winter` downloads it
when it's first needed.

## Update

```sh
winter update --check    # report newer stable releases
winter update            # install them and move your defaults
```

`winter update` leaves pins alone, and it skips a role that has no default.

## Try a version once

```sh
winter run workspace 0.1.0-rc.1 -- status
```

This runs exactly that release, whatever is selected, and saves nothing. Everything after `--` goes to the component.

## Work offline

`winter --offline <command>`, or `WINTER_OFFLINE=1` in the environment, stops `winter` from contacting a release source.
Installed releases still run. A missing one fails and names the command that installs it. Use this in scripts that must
not download anything.
