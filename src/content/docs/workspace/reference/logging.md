---
title: "Log records and their threshold"
description: "Log records and their threshold"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/logging.md"
sidebar:
  label: "Log records and their threshold"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

Log records go to stderr. Without a switch the threshold is `WARNING`. `-v` logs at `DEBUG` and wins over the variable.
`WINTER_LOG_LEVEL` sets the threshold by name, in any letter case: `DEBUG`, `INFO`, `WARNING` or `WARN`, `ERROR`,
`CRITICAL` or `FATAL`, and `NOTSET`, which leaves the threshold at `WARNING`. Any other value is ignored silently.

A warning that is not a log record is written to stderr whatever the threshold, such as the notice of `repo list` when
the declared projects and the directories under `projects/` disagree.
