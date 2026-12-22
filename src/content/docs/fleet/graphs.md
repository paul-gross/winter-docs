---
title: Write a workflow graph
description: Define the steps your agents follow, what each may decide, and where people step in.
---

A graph is a YAML file and a directory of prompts. This one reproduces a bug, fixes it, asks you to approve the fix, and
lands it.

```text
bug-triage/
├── graph.yaml
└── prompts/
    ├── reproduce.md
    └── fix.md
```

```yaml
name: bug-triage
entry: reproduce

sessions:
  code:
    model: ["blizzard:advanced"]
  review:
    model: ["blizzard:basic"]

nodes:
  reproduce:
    executor: runner
    session: fresh:code
    prompt: ./prompts/reproduce.md
    produces: [reproduction]
    judgement:
      prompt: Did you reproduce the bug?
      choices:
        reproduced: {description: A failing test shows the bug., to: fix}
        cannot-reproduce: {description: The report cannot be reproduced., to: escalate}

  fix:
    executor: runner
    session: resume:code
    prompt: ./prompts/fix.md
    produces:
      - {name: commit, kind: git_commit}
    judgement:
      prompt: Does the failing test pass, with the fix committed and pushed?
      choices:
        fixed: {description: The test passes and the fix is pushed., to: approve}
        stuck: {description: The bug is still there., to: fix}
    retries: {max: 2, exhausted: escalate}

  approve:
    executor: runner
    judgement:
      by: human
      choices:
        approve: {description: Land the fix., to: deliver}
        rework: {description: Send it back., to: fix}

  deliver:
    executor: hub
    action: land
    judgement:
      choices:
        landed: {description: Every repository landed., to: done}
        conflict: {description: The branch conflicts with its base., to: fix}
        failure: {description: Delivery ended without landing., to: fix}
        inherited-failure: {description: The base branch itself is failing., to: fix}
```

`prompts/reproduce.md` is an ordinary instruction to an agent:

```md
Read the work items with `winter runner work-items`. Write a failing test. Publish what you found as the `reproduction`
artifact.
```

## Upload it

```sh
winter hub graph mint bug-triage/graph.yaml
winter hub graph list
```

`mint` checks the graph and lists every error it finds. Send a chunk through it, before the chunk has started, with:

```sh
winter hub chunk set ch_01… --graph gr_01…
```

## Nodes

| `executor` | Runs                                                              |
| ---------- | ----------------------------------------------------------------- |
| `runner`   | An agent with a `prompt`, or your own `checks` with `mode: shell` |
| `hub`      | An `action` of the hub, such as `land`                            |

**Results.** `produces` lists the artifacts a step must publish. An entry with `kind: git_commit` is a pushed commit,
and that's what `land` delivers.

**Checks.** `checks` are commands the runner runs itself, so an agent can't just claim they passed.
[Runner checks](/fleet/operate/runner-checks/) shows how to use them.

**Limits.** `retries` sets how many times a failed step is tried again, and what happens after that. `max: 2` allows
three attempts in all. `time_limit_seconds` stops a step that takes too long.

## Judgements

Each entry in `choices` has a `description`, which tells the agent when to pick it, and a `to`:

- another node
- `done`, which finishes the chunk
- `escalate`, which stops and asks a person; only for runner nodes
- `graph:<name>`, which hands the chunk to another graph

`by: human` makes the node a gate. It needs no prompts, and the chunk waits until someone chooses. A shell node has
exactly the choices `pass` and `fail`, and a hub node must handle `failure`.

## Sessions

`sessions` names the agent sessions the graph uses and the models each prefers, in order. `blizzard:frontier`,
`blizzard:advanced` and `blizzard:basic` are tiers that each runner maps to a model of its own.

A node's `session` says how it uses one:

| Value         | Meaning                                     |
| ------------- | ------------------------------------------- |
| `fresh:code`  | Start a new `code` session                  |
| `resume:code` | Continue the last `code` session            |
| `fresh`       | Start a new session that belongs to no name |
| `resume`      | Continue the chunk's last session           |

Long sessions cost more and drift. `rotate` replaces one after a number of uses or tokens.

## Change a graph

Edit the file and mint it again. The new version takes effect for new chunks, and chunks under way keep the old one.

To see how the packaged graphs are written, read
[their source](https://github.com/paul-gross/blizzard/tree/v0.7.0/src/winter_fleet/hub/graphs).
[Graph node keys](/fleet/operate/deployment/graph-node-keys/) covers individual keys in depth.
