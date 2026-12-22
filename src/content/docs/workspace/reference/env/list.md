---
title: "winter workspace env list"
description: "List the feature environments present"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/env/list.md"
sidebar:
  label: "env list"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

`winter-workspace env list` lists each feature environment present with its feature branch, by ascending index. An
environment is present when its directory holds a directory named as a declared project; the names considered are the
configured aliases and those the env index registry records. It writes nothing and reaches no network.

The feature branch is that of the first worktree, among the projects that are not pinned, whose branch follows a branch
of `origin`; a connected branch counts before it is first pushed. Where no worktree follows one, the table shows `-`.
The table's `STATUS` column is always `-`.

Drift between the declared projects and `projects/`, and registry entries that break the index layout, are warnings on
stderr; they do not change the exit code. A configuration or state file that cannot be read, or a git call that fails,
exits 1 with nothing on stdout.

`winter-workspace env list --json` prints one array with an object for each environment: `environment` (its `name`,
`index`, `path`, and `workspace` values), `feature_branch` or null, `distinct_remote_count`, the number of different
`origin` branches the worktrees follow, and an empty `extensions` object.

## Help

```text
List all feature envs

Usage: winter-workspace env list [OPTIONS]

Options:
      --json  Print the result as one JSON document
  -h, --help  Print help
```
