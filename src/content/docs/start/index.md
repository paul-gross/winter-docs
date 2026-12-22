---
title: What is Winter?
description: How the winter launcher, Winter Workspace and Winter Fleet fit together, and which of them you need.
---

Winter is a set of tools for developing software with many coding agents at once. One agent in one checkout is easy to
manage. Several of them soon get in each other's way: they share a working tree, ports and a database, and each one
waits for you to hand it the next task.

Winter has three parts. Each is released on its own.

| Part                            | What it does                                                                                     | You run                       |
| ------------------------------- | ------------------------------------------------------------------------------------------------ | ----------------------------- |
| [Winter](/winter/)              | Installs the other two and runs the version each project selects                                 | `winter`                      |
| [Winter Workspace](/workspace/) | Gives each piece of work an environment: worktrees of every repository, ports, services and data | `winter workspace`            |
| [Winter Fleet](/fleet/)         | Takes work from a queue, runs agents through a workflow you define, and lands the result         | `winter hub`, `winter runner` |

## Which do I need?

**You work with agents interactively and they collide.** Start with [Winter Workspace](/workspace/quick-start/). It runs
on your machine, and you or your agents drive it from the command line.

**You want work to proceed without you handing it out.** Start with [Winter Fleet](/fleet/quick-start/). A hub holds the
queue, and runners on your machines work through it. A hub and a runner on one laptop is a complete installation.

**Both.** A Fleet runner can work in Winter Workspace environments, so its agents get the same repositories, ports and
services that you do. It can also use plain git worktrees, so neither product requires the other.

You need the `winter` launcher in every case, and [installing it](/winter/install/) is one download.

## Reading these docs

Each product's section names the version it describes. The command references are imported from that version's own
built-in guidance, which you can also read offline:

```sh
winter workspace context
winter hub context
winter runner context
```

Agents can read this site as text: every page is in `llms-full.txt` at the site root, and `llms.txt` lists a smaller
file for each product.
