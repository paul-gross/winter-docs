---
title: "winter workspace repo"
description: "Repository commands"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/repo.md"
sidebar:
  label: "repo"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

The `repo` commands read and edit the repositories a workspace declares: projects, which each environment has a worktree
of, and standalones, which the workspace checks out once. They clone and delete nothing.

- Read [`winter-workspace context repo/list`](/workspace/reference/repo/list/) to list the repositories of the workspace.
- Read [`winter-workspace context repo/add`](/workspace/reference/repo/add/) to declare a repository.
- Read [`winter-workspace context repo/remove`](/workspace/reference/repo/remove/) to remove a declaration.

## Help

```text
Manage the repositories of the workspace

Usage: winter-workspace repo [COMMAND]

Commands:
  add     Add a repository to the workspace configuration
  list    List the repositories of the workspace
  remove  Remove a repository from the workspace configuration

Options:
  -h, --help  Print help
```
