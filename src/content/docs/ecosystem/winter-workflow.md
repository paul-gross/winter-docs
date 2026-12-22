---
title: winter-workflow
description: Skills and agents for planning, building and reviewing software in a Winter workspace.
---

[winter-workflow](https://github.com/paul-gross/winter-workflow) is its maintainer's own way of building software with
agents, packaged as an extension. Use it as it is, or fork it as the start of your own.

## Building

Skills are installed with the prefix `wf`, so `snowball` below is `wf-snowball` in your session. Each suits a different
shape of work:

| Skill             | Use it for                                                                       |
| ----------------- | -------------------------------------------------------------------------------- |
| `snowball`        | A small, focused change to existing code                                         |
| `glacier`         | One feature, built in ordered phases, each verified before the next              |
| `flurry`          | Several small, independent features, built in parallel in their own environments |
| `iceberg`         | Conversational work across several environments or repositories at once          |
| `ice-age`         | A program of work too large for one plan                                         |
| `rapid-iteration` | Fast back and forth, with tests and review left until later                      |

## Reviewing

A review runs in a fresh context, so the reviewer isn't influenced by the session that wrote the change. There are
skills for reviewing code (`cold-review`), agent instructions (`context-review`), public documentation
(`documentation-review`) and plans (`plan-review`). `pre-release` runs several over everything you haven't pushed.

## Agents

The skills hand work to agents that each do one job: exploring code, implementing, verifying a backend or a frontend, or
reviewing. They look for your project's own rules in its context, so what you write there changes how they work.

## Install

```sh
winter workspace repo add https://github.com/paul-gross/winter-workflow.git --standalone --name winter-workflow
winter workspace setup
```

Its [methodology index](https://github.com/paul-gross/winter-workflow/blob/master/methodology/index.md) describes each
process in full.
