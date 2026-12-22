---
title: "winter workspace standalone update"
description: "Re-pin standalone repositories"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/standalone/update.md"
sidebar:
  label: "standalone update"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

`winter-workspace standalone update` takes each standalone repository that declares a `ref`, fetches it, resolves the `ref`
again, checks out the result, and records it in the lock. It changes checkouts. `winter-workspace standalone update <repo>`
limits the run to the standalones named, each a bare name or a glob. A name that is no pinned standalone exits 1 before
anything changes; a glob that matches nothing is no error.

The `ref` resolves as a remote branch, then a tag, then a commit. A branch is reset to `origin/<ref>`, so commits only
the local branch held are left to the reflog; a tag or a commit is checked out detached. A standalone already on the
resolved commit, with that commit in the lock, is reported up to date and the lock is not rewritten.

A checkout with uncommitted changes, untracked files included, is reported as an error and left alone.
`winter-workspace standalone update --autostash` stashes the changes to tracked files and restores them after; a
restore that conflicts leaves the stash in place and prints a warning. Do not use it on a checkout whose only changes
are untracked files: nothing is stashed, yet the run still pops the newest stash the checkout already holds. A
standalone whose checkout is missing is skipped with a warning. `--autostash` belongs to update and `--force` to
freeze; either given to the other command exits 2.

A pin error on one standalone does not stop the next, and the run then exits non-zero. A `HEAD` that cannot be read, a
lock that cannot be read or written, and a git that cannot be started end the whole run.

`winter-workspace standalone update --json` prints each event as one line of JSON.
To pin an unpinned repository where it already is, see [`winter-workspace context standalone/freeze`](/workspace/reference/standalone/freeze/).

## Help

```text
Re-resolve configured ref pins for standalone repositories and update the lock

Usage: winter-workspace standalone update [OPTIONS] [REPOS]...

Arguments:
  [REPOS]...  Standalone names or globs; all pinned standalones when omitted

Options:
      --autostash  Stash a dirty working tree before re-pinning and restore it afterward
      --json       Print each event as one line of JSON
  -h, --help       Print help
```
