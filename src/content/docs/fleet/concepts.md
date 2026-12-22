---
title: Concepts
description: How work moves through a fleet, from a request to landed code.
---

## Work items and chunks

A **work item** is a request: a GitHub issue, or an item you write on the hub. The hub schedules **chunks**. A chunk
holds one or more work items and covers every repository the change touches, so one feature across an API and a web app
is one chunk.

A new chunk is `not_ready`. Promoting it lets a runner take it.

## Graphs

A chunk moves through a **graph**. Each step is a **node**. Most nodes give an agent a prompt. When the agent finishes,
it picks one of the outcomes the node offers, called a **judgement**, and that outcome decides the next node.

```text
build ──done──▶ review ──pass──▶ deliver ──landed──▶ done
  ▲               │                 │
  └─────fail──────┴────conflict─────┘
```

A graph can keep an agent's session between steps or start a new one. Building usually resumes, so the agent remembers
what it tried. Reviewing usually starts fresh, so the reviewer isn't influenced by the work it reviews.

An uploaded graph never changes. Uploading a new version affects new chunks, and those already under way finish on
theirs.

## Packaged graphs

`winter hub graph sync` loads these:

| Graph              | For                                                                      |
| ------------------ | ------------------------------------------------------------------------ |
| `default-delivery` | Reads the work and routes it to one of the others; new chunks start here |
| `bas-dwf`          | Ordinary development                                                     |
| `adv-dwf`          | Development with a reviewed plan and more checks                         |
| `bas-hwf`          | Changes to agent instructions and tooling                                |
| `garden-routine`   | Recurring sweeps that look for problems                                  |
| `ideation`         | Sweeps that propose new ideas for a project                              |

## Runners and environments

A **runner** claims chunks from the hub and gives each an environment with a worktree of every repository. Its `basic`
provider makes plain git worktrees. The `winter` provider uses a [Winter Workspace](/workspace/), so agents also get its
services and data.

A claim is a **lease** with a number that goes up each time the chunk changes hands. A worker that lost its lease can't
overwrite the work of the one that replaced it, so a crash or a restart is safe.

## Delivery

The hub lands the work, not the agent. It opens a pull request and merges when CI passes, or follows whichever
[landing policy](/fleet/operate/deployment/delivery-policy/) the repository has. It records each landing, so a retry
never lands a repository twice.

If CI fails or the branch conflicts, the chunk goes back into the graph. If the hub can't tell whether landing is safe,
for example because the repository has no CI, it stops and asks you.

## When a person is needed

| What you see      | What happened                                 | What to do                                                   |
| ----------------- | --------------------------------------------- | ------------------------------------------------------------ |
| A **question**    | An agent asked something                      | `winter hub question answer`                                 |
| A **decision**    | The chunk reached a gate                      | `winter hub decision resolve`                                |
| An **escalation** | The work ran out of retries or can't continue | Fix the cause, then `winter hub chunk requeue`, or take over |

## Projects and tenants

A hub holds one or more **tenants**, which share nothing. Inside a tenant, **projects** divide the work, and each links
to the repositories and work sources it uses. A new hub has one of each, named `default`, and you can ignore both until
you need more.

## Gardening

A **routine** sweeps a project for one kind of problem on a schedule and records each as a **finding**. The fleet groups
findings into **proposals**, and you accept or decline each one. An accepted proposal becomes a work item.
[Routines and scopes](/fleet/operate/deployment/routines-and-scopes/) covers the setup.
