---
title: Glossary
description: The words Winter uses, and what they mean.
---

## Winter

**Component**: a separately released Winter program that the launcher installs and runs.

**Role**: the word that selects a component on the `winter` command line: `workspace`, `hub` or `runner`.

**Selection**: the version of a role that runs in a directory. A workspace pin, a `.winterrc` or your own default
[decides it](/winter/versions/).

## Winter Workspace

**Workspace**: a directory, itself a git repository, that declares your repositories in `.winter/config.toml` and holds
the environments made from them.

**Project repository**: a repository you develop. Every feature environment has a worktree of it.

**Source checkout**: the clone of a project repository under `projects/`. It stays on the main branch, and you don't
edit it.

**Standalone repository**: a repository the workspace clones once and shares between environments, such as an extension.

**Feature environment**: a directory such as `alpha/` with a worktree of each project on a branch named after it, and a
range of ports of its own.

**Provisioning**: bringing an environment to a working state: its dependencies, then its resources, then its data.

**Service provider**: what runs an environment's services: Docker, process-compose or tmux.

**Extension**: a repository with a `winter-ext.toml` that adds skills, agents, context, hooks or checks to a workspace.

## Winter Fleet

**Hub**: the service that holds the queue, the workflow graphs and the record of all work, and that lands finished work.

**Runner**: a worker pool on one machine. It claims work from the hub and starts agents. A **runner host** is the daemon
that runs one or more runners.

**Work item**: a request, such as a GitHub issue or an item written on the hub.

**Chunk**: the unit of work the hub schedules. It holds one or more work items and every repository the change touches.

**Graph**: the workflow a chunk moves through. Its **nodes** are the steps.

**Judgement**: the outcome chosen at the end of a node, which decides the next node.

**Worker**: an agent session carrying out one step of one chunk.

**Lease**: a runner's time-limited hold on a chunk. Its number, the **epoch**, stops a stale worker from overwriting
newer work.

**Artifact**: something a step produces for later steps, such as review findings or a pushed commit.

**Gate**: a step where a person decides.

**Routine**: a recurring sweep of a project that records **findings** and writes **proposals** for a person to accept or
decline.

**Tenant**: an isolated scope on a hub. **Projects** divide the work inside one.
