---
title: Configuration
description: The files and environment variables the winter launcher reads.
---

## Files

| File                           | Holds                                                      | Shared with               |
| ------------------------------ | ---------------------------------------------------------- | ------------------------- |
| `~/.config/winter/config.toml` | Your default versions                                      | No one                    |
| `.winterrc`                    | Versions for a directory and everything below it           | Whoever has the directory |
| `.winter/config.toml`          | A workspace's pin of Winter Workspace, beside its settings | Everyone in the workspace |

The launcher reads the `[versions]` table of each. In `.winter/config.toml` only `workspace` counts.
[Choose versions](/winter/versions/) explains which file wins.

The workspace file has one more key for the launcher: `enable-legacy-winter = true` lets it run the
[Python CLI](/legacy/getting-started/) for commands such as `winter ws`.

## Environment variables

| Variable                  | Effect                                                                    |
| ------------------------- | ------------------------------------------------------------------------- |
| `XDG_CONFIG_HOME`         | Holds your defaults in `winter/config.toml`; `~/.config` when unset       |
| `XDG_CACHE_HOME`          | Holds installed releases in `winter/versions`; `~/.cache` when unset      |
| `WINTER_OFFLINE`          | `1` contacts no release source, `0` allows it; any other value is refused |
| `GITHUB_TOKEN`            | Authenticates release lookups, which raises GitHub's rate limit           |
| `HTTPS_PROXY`, `NO_PROXY` | The proxy for downloads, and the hosts that bypass it                     |

## Installed releases

Releases are kept under `~/.cache/winter/versions/<role>/<version>/`. The launcher verifies each download and refuses an
installed release that is incomplete or reached through a symbolic link. If it refuses one, move that directory aside
and run `winter install <role> <version>` again.
