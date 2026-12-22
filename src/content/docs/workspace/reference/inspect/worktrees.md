---
title: "winter workspace inspect worktrees"
description: "List the checkouts that exist"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/inspect/worktrees.md"
sidebar:
  label: "inspect worktrees"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

`winter-workspace inspect worktrees` lists the checkout directories that exist: the project worktrees of each environment
present, then the standalone repositories, then the workspace itself, which is always listed. Each row has a label, a
kind, and an absolute path.

`winter-workspace inspect worktrees --status` adds the commits ahead and behind and the number of dirty paths. A worktree is
counted against `origin/<main-branch>` of its project, and the workspace against the upstream of its branch; a
standalone is not counted. The counts come from the `git` on `PATH`, searched in `/bin` and then `/usr/bin` when
`PATH` is unset. Git gets the caller's environment less `WINTER_LAUNCH_TIME`, with `LANGUAGE` and `LC_ALL` set to `C`,
and with `GIT_SSH_COMMAND` set to `ssh -o ConnectTimeout=10 -o ServerAliveInterval=30 -o ServerAliveCountMax=3`
unless it is already set, to an empty value included. A git call that fails on a worktree ends the command with exit
code 1: nothing goes to stdout, and the failure is written once to stderr, with a log record as well under `-v`.

`winter-workspace inspect worktrees --json` prints one document with an object for each location. With `--status` every
location also has `ahead`, `behind`, and `dirty`, each a number, or null where it was not counted.

## Help

```text
List the worktree, standalone, and workspace locations that exist

Usage: winter-workspace inspect worktrees [OPTIONS]

Options:
      --json    Print the result as one JSON document
      --status  Add the ahead, behind, and dirty counts git gives for each location
  -h, --help    Print help
```
