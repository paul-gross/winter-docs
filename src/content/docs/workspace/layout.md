---
title: How a workspace is laid out
description: The directories of a workspace, what belongs in each, and what is committed.
---

```text
my-workspace/
├── .winter/
│   ├── config.toml          the workspace definition, committed
│   ├── config.local.toml    your own overrides, not shared
│   ├── config/              service provider configuration
│   └── state.toml           port assignments, kept by Winter
├── AGENTS.md                instructions for agents
├── AGENTS.winter.md         index of installed extensions, generated
├── projects/
│   ├── api/                 source checkout
│   └── web/
├── alpha/                   feature environment
│   ├── api/                 worktree of projects/api, branch alpha
│   └── web/
├── beta/
└── winter-github/           standalone repository
```

## The definition

The workspace is its own git repository. `.winter/config.toml` declares everything needed to rebuild the rest, so a new
team member clones the workspace and runs:

```sh
winter workspace setup
```

`setup` is safe to repeat. Run it after you pull a change to the configuration. Put settings that are only yours in
`.winter/config.local.toml`.

Winter keeps the source checkouts, environments and installed skills out of the workspace's git status. It doesn't do
that for two files that belong to your machine, so add them to the workspace's `.gitignore`:

```text
.winter/config.local.toml
.winter/state.toml
```

## Source checkouts

`projects/<name>` is the clone that every worktree of that repository comes from. It follows the main branch, and
`fetch` and `pull` move it forward. Don't work in it.

## Feature environments

An environment is a directory at the workspace root with a worktree of every project. Its name is also a branch name,
and can't contain `/`, start with `.`, or be `workspace`, `projects` or the directory of a standalone repository. The
ten names `alpha`, `beta`, `gamma`, `delta`, `epsilon`, `zeta`, `eta`, `theta`, `iota` and `kappa` are aliases with
fixed port ranges, so `alpha` has the same ports on every machine.

## Standalone repositories

Some repositories are useful in every environment but aren't developed in them, such as extensions and shared context.
Declare those with `--standalone`. Winter clones each one once, at the workspace root.

You can pin a standalone to a branch, tag or commit with `ref`. `winter workspace standalone freeze` pins each unpinned
one to its current commit.

## Where commands run

Run `winter workspace` from anywhere inside the workspace. Most commands take a pattern:

| Pattern     | Selects                     |
| ----------- | --------------------------- |
| `alpha`     | Every repository in `alpha` |
| `alpha/api` | One worktree                |
| `'*/api'`   | `api` in every environment  |

Quote a pattern that contains `*`, so your shell doesn't expand it.
