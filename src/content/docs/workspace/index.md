---
title: Winter Workspace
description: Give every coding agent an environment of its own, across all of your repositories.
sidebar:
  label: Overview
---

Winter Workspace gives each piece of work an environment of its own: a worktree of every repository, a range of ports,
running services and prepared data. You can have several agents building different features at once, and none of them
sees another's half-finished changes.

:::note[Release candidate]

These pages describe Winter Workspace 0.1.0-rc.1. It has no stable release yet, so you
[select this version by name](/winter/install/#install-winter-workspace).

:::

## What it handles

- **Environments.** One command makes `alpha/`, with a worktree of each repository on its own branch.
- **Git across repositories.** Fetch, pull, connect, push and compare a feature in all of its repositories at once.
- **Setup.** Dependencies, databases and seed data are declared once and applied to each environment.
- **Services.** Each environment runs its own copy of the application, on ports that don't clash.
- **Agent tooling.** Skills, agents and context from extensions are installed for Claude Code, Codex and OpenCode.

The workspace is a git repository, so your team shares the same definition. Your project repositories need no changes
and hold no knowledge of Winter.

## Start

- [Quick start](/workspace/quick-start/): from nothing to an environment with a service running in it
- [How a workspace is laid out](/workspace/layout/)
- [Moving from the Python CLI](/workspace/migrating/), if you used `winter ws`

## Look something up

- [`config.toml`](/workspace/configuration/)
- [Command reference](/workspace/reference/), also available offline as `winter workspace context`
