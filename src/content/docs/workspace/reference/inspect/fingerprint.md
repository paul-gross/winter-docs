---
title: "winter workspace inspect fingerprint"
description: "Print the content digest of the workspace definition"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/inspect/fingerprint.md"
sidebar:
  label: "inspect fingerprint"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

`winter-workspace inspect fingerprint` prints one 64-character hexadecimal digest of the tracked content of the
workspace repository and of each standalone repository, with the standalones' names. Uncommitted changes to tracked
files count; untracked files, history, and where a repository was cloned from do not, nor do `projects/` and the
feature environments. Two checkouts of one definition have one digest.

A standalone that is not checked out, and a git call that fails, end the command with exit code 1. It reads no network,
and no checkout or index is changed: its only writes to a repository are unreferenced objects. Its scratch index is
made under `TMPDIR`, or `/tmp` when that is unset or empty, and removed afterwards.

`winter-workspace inspect fingerprint --json` prints one document with the `digest` and, for the workspace and for each
standalone, its `name`, `commit`, `tree`, and `dirty`.

## Help

```text
Print the content digest of the workspace definition

Usage: winter-workspace inspect fingerprint [OPTIONS]

Options:
      --json  Print the digest and the parts it is made from as one JSON document
  -h, --help  Print help
```
