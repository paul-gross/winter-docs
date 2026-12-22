---
title: "winter workspace repo list"
description: "List the repositories of the workspace"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/repo/list.md"
sidebar:
  label: "repo list"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

`winter-workspace repo list` prints one row for each repository: its URL or `-`, its type, its location from the
workspace root, and `[pinned]` on a pinned project. The implicit `product` and `harness` repositories come first when
present, then the standalones, then the projects. Nothing is changed.

When the declared projects and the directories under `projects/` disagree, one notice line goes to stderr, whatever the
log threshold: it names the declared projects that have no directory and the directories no project declares.

`winter-workspace repo list --json` prints one document with an object for each repository, its location absolute.

## Help

```text
List the repositories of the workspace

Usage: winter-workspace repo list [OPTIONS]

Options:
      --json  Print the result as one JSON document
  -h, --help  Print help
```
