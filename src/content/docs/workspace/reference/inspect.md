---
title: "winter workspace inspect"
description: "Inspect workspace definitions and checkouts"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/inspect.md"
sidebar:
  label: "inspect"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

- Read [`winter-workspace context inspect/worktrees`](/workspace/reference/inspect/worktrees/) to list the checkouts that exist and their Git counts.
- Read [`winter-workspace context inspect/fingerprint`](/workspace/reference/inspect/fingerprint/) to print the content digest of the workspace definition.
- Read [`winter-workspace context inspect/dependencies`](/workspace/reference/inspect/dependencies/) to print the extension dependency graph.
- Read [`winter-workspace context inspect/agents`](/workspace/reference/inspect/agents/) to inspect agent models, effort, overrides, and their provenance.
- Read [`winter-workspace context inspect/path`](/workspace/reference/inspect/path/) to locate the directory for a kind of generated artifact.

## Help

```text
Inspect workspace paths, configuration, and state

Usage: winter-workspace inspect [COMMAND]

Commands:
  agents        Inspect agent models and effort per harness
  dependencies  Print the module dependency graph of the workspace
  fingerprint   Print the content digest of the workspace definition
  path          Print an artifact kind's directory
  worktrees     List the worktree, standalone, and workspace locations that exist

Options:
  -h, --help  Print help
```
