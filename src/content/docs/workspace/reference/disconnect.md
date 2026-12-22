---
title: "winter workspace disconnect"
description: "Remove the upstream of worktrees"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/disconnect.md"
sidebar:
  label: "disconnect"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

`winter-workspace disconnect PATTERNS...` removes the upstream of the branch each matched worktree has checked out.
It changes git configuration only: no branch, commit, or file is touched, nothing is fetched, and `push.default` stays.

A pattern is `<env>/<repo>`; a bare `<env>` means every repository of it, and either half may be a glob. A literal
environment that does not exist is refused before anything is changed. For a detached worktree the branch named as its
environment is the one disconnected.

A branch with no remote configured is left as it is and still listed as disconnected. A branch with a remote and no
merge ref, as a connect that failed halfway can leave, is refused by git, which stops the run: connect that worktree
again, then disconnect it. A pinned worktree is never disconnected; it is listed as skipped. A matched worktree that is
missing on disk, or is no git repository, is warned about and left out.

The first failure stops the run with exit code 1. What was already removed stays removed: the result names the failed
worktree and those not attempted. In text those two rows are on stderr. A run that matches nothing exits 0. No pattern
at all is a usage error, exit code 2.

`--json` prints one document with `patterns`, `disconnected`, `count`, `failed` (null when nothing failed),
`unattempted`, `skipped_pinned`, and `missing`.

Read [`winter-workspace context connect`](/workspace/reference/connect/) to connect worktrees to a feature branch.

## Help

```text
Remove upstream tracking without moving worktrees

Usage: winter-workspace disconnect [OPTIONS] <PATTERNS>...

Arguments:
  <PATTERNS>...  One or more <env>/<repo> patterns

Options:
      --json  Print the result as one JSON document
  -h, --help  Print help
```
