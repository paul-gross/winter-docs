---
title: "winter workspace env"
description: "Create, inspect, and manage feature environments"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/env.md"
sidebar:
  label: "env"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

- Read [`winter-workspace context env/create`](/workspace/reference/env/create/) to create or reconcile one feature environment.
- Read [`winter-workspace context env/list`](/workspace/reference/env/list/) to list the feature environments present and the branch each follows.
- Read [`winter-workspace context env/show`](/workspace/reference/env/show/) to inspect one scope's paths, ports, Git tracking, and runtime.
- Read [`winter-workspace context env/export`](/workspace/reference/env/export/) to print a scope's shell exports.
- Read [`winter-workspace context env/index`](/workspace/reference/env/env-index/) to look up the port-offset index of a feature environment name.
- Read [`winter-workspace context env/reset`](/workspace/reference/env/reset/) to return an environment's non-pinned worktrees to their main baselines and disconnect them.
- Read [`winter-workspace context env/clean`](/workspace/reference/env/clean/) to remove the untracked files of worktrees.
- Read [`winter-workspace context env/destroy`](/workspace/reference/env/destroy/) to tear down feature environments.

## Help

```text
Manage feature environments

Usage: winter-workspace env [COMMAND]

Commands:
  clean    Remove untracked files and directories from matched worktrees
  create   Create or reconcile one feature environment
  destroy  Tear down each feature environment the patterns select
  export   Print a scope's environment as shell export lines
  index    Print the port-offset index for a feature env name
  list     List all feature envs
  reset    Reset unpinned worktrees to their origin main branches and disconnect them
  show     Show a scope's layout, tracking, and service state

Options:
  -h, --help  Print help
```
