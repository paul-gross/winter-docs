---
title: "winter workspace standalone"
description: "Update and freeze standalone repository pins"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/standalone.md"
sidebar:
  label: "standalone"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

- Read [`winter-workspace context standalone/update`](/workspace/reference/standalone/update/) to fetch and re-pin standalone repositories with declared refs.
- Read [`winter-workspace context standalone/freeze`](/workspace/reference/standalone/freeze/) to pin previously unpinned standalones at their current commits.

## Help

```text
Manage standalone repositories

Usage: winter-workspace standalone [COMMAND]

Commands:
  freeze  Pin unpinned standalone repositories to their current commits
  update  Re-resolve configured ref pins for standalone repositories and update the lock

Options:
  -h, --help  Print help
```
