---
title: "Exit codes and interrupts"
description: "Exit codes and interrupts"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/exit-codes.md"
sidebar:
  label: "Exit codes and interrupts"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

| Code    | Meaning              | When                                                                                                    |
| ------- | -------------------- | ------------------------------------------------------------------------------------------------------- |
| `0`     | Success              | The command completed, or `help`, `-h`, `--help`, `--version`                                           |
| `1`     | Failure              | The command failed, a declined confirmation, an interrupt, unwritable stdout, or an internal failure    |
| `2`     | Usage error          | An unknown command or option, a missing or unexpected argument, or a bare root or group with no command |
| `130`   | Interrupted          | An interrupt of `dashboard`, `service status`, `service logs`, or the wait of `service up --wait`       |
| `1–255` | Provider passthrough | A failing provider under `service status`, `down`, `restart`, `up`, or `logs`: the first one's code     |

An interrupt otherwise ends the command at once with `aborted` on stderr. Commands that run external work, such as
`provision` and the `service` commands, let the running call finish first; each command's guidance says how. A process
started with the interrupt signal ignored keeps ignoring it.
