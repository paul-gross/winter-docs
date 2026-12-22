---
title: "Command reference"
description: "Workspace guidance"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/root.md"
sidebar:
  label: "Overview"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

Use `winter-workspace -h` for command syntax, or `winter-workspace help env reset` for a specific command. Help
accepts a group name alone too, as in `winter-workspace help env`. Read `winter-workspace context topics` for all
guidance or [`winter-workspace context context`](/workspace/reference/context/) for how to read and cite topics.

## Set up and run a workspace

- Start with [`winter-workspace context guide`](/workspace/reference/guide/) for onboarding and project documentation.
- Read [`winter-workspace context init`](/workspace/reference/init/) to create a workspace in the current directory.
- Read [`winter-workspace context repo`](/workspace/reference/repo/) to manage the repository declarations.
- Read [`winter-workspace context setup`](/workspace/reference/setup/) to reconcile checkouts and apply workspace configuration.
- Read [`winter-workspace context env`](/workspace/reference/env/) to create, inspect, reset, clean, or destroy feature environments.
- Read [`winter-workspace context provision`](/workspace/reference/provision/) to provision them or run configured cleanup.
- Read [`winter-workspace context service`](/workspace/reference/service/) to manage and observe services.

## Work with Git across repositories

- Read [`winter-workspace context status`](/workspace/reference/status/) and [`winter-workspace context diff`](/workspace/reference/diff/) to check worktree state and changes.
- Read [`winter-workspace context fetch`](/workspace/reference/fetch/), [`winter-workspace context pull`](/workspace/reference/pull/), and [`winter-workspace context push`](/workspace/reference/push/) for remotes.
- Read [`winter-workspace context connect`](/workspace/reference/connect/) and [`winter-workspace context disconnect`](/workspace/reference/disconnect/) to change upstream tracking.
- Read [`winter-workspace context checkout`](/workspace/reference/checkout/) to adopt a branch in an environment.
- Read [`winter-workspace context merge`](/workspace/reference/merge/) to integrate a local ref. Put the ref last, after the targets.
- Read [`winter-workspace context reset`](/workspace/reference/reset/) to reset selected worktrees to a ref, or [`winter-workspace context restack`](/workspace/reference/restack/)
  to replay a stack of environment branches.
- Read [`winter-workspace context standalone`](/workspace/reference/standalone/) to update and freeze standalone repository pins.
- Read [`winter-workspace context prune`](/workspace/reference/prune/) to remove artifacts that configuration no longer declares.

## Inspect and check

- Read [`winter-workspace context inspect`](/workspace/reference/inspect/) to find checkouts, dependencies, agent configuration, and artifact paths.
- Read [`winter-workspace context doctor`](/workspace/reference/doctor/) to check the workspace and report each result.
- Read [`winter-workspace context dashboard`](/workspace/reference/dashboard/) for the terminal overview and its shortcuts.
- Read [`winter-workspace context lint`](/workspace/reference/lint/) to run checks over projects, environments, or changed files.
- Read [`winter-workspace context exit-codes`](/workspace/reference/exit-codes/) for what each exit code and an interrupt mean.
- Read [`winter-workspace context logging`](/workspace/reference/logging/) for log records and the `-v` and `WINTER_LOG_LEVEL` switches.
- Read [`winter-workspace context tracing`](/workspace/reference/tracing/) for what a command sends when tracing is on.
