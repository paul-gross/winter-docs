---
title: Winter Fleet
description: Queue work, and have coding agents on your own machines build, review and land it.
sidebar:
  label: Overview
---

Winter Fleet runs coding agents without you handing out each task. You queue work, and runners on your own machines
carry it through a workflow you control. The code lands, or the fleet stops and tells you where it needs you and why.

These pages describe Winter Fleet 0.7.0. The product was called **Blizzard**, and you'll still see that name in the
repository, in some settings, and in the container image. It's pre-1.0, so a minor release can break compatibility.

## The parts

| Part       | What it is                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------ |
| **Hub**    | The service that holds the queue and the workflows, lands finished work, and has the board |
| **Runner** | The daemon on a worker machine that claims work and starts agents                          |
| **Graph**  | The workflow: steps, the outcomes of each, and where each outcome leads                    |

A hub and a runner on one laptop is a complete installation. A team can share one hub, with each engineer running their
own runner. Runners always call the hub, so the hub never needs to reach a machine.

## Three commands

| Command         | Use it to                                                                       |
| --------------- | ------------------------------------------------------------------------------- |
| `winter hub`    | Queue, inspect and steer work, and manage graphs, repositories and settings     |
| `winter runner` | See and control a runner on this machine; agents use it to report their results |
| `winter-fleet`  | Install, start, upgrade and repair the hub and runner services                  |

## What you decide

- **The workflow.** Use a packaged graph or [write your own](/fleet/graphs/).
- **Where people step in.** Add a gate to any step.
- **How code lands.** Merge when CI passes, fast-forward, or leave the merge to a person.
- **What it may spend.** [Caps on each runner](/fleet/operate/deployment/spend/) stop it from starting more work.

How to build, test and review your code stays in your repositories, where agents already look for it.

## Next

- [Quick start](/fleet/quick-start/): a hub and a runner on one machine
- [Concepts](/fleet/concepts/)
- [Land work on GitHub](/fleet/landing/)
- [Install a shared hub](/fleet/operate/install/) with Docker Compose
