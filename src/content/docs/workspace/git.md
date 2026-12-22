---
title: Git across repositories
description: Move one feature through several repositories, from its branch to its push.
---

A feature often touches more than one repository. Winter runs the operations that should happen in all of them together,
and leaves everything else, such as staging, committing and resolving conflicts, to git.

## Start a feature

```sh
winter workspace fetch
winter workspace connect alpha feat/search
```

`connect` makes each worktree in `alpha` follow `feat/search` on `origin`. The branch doesn't need to exist yet. The
local branch keeps the name `alpha`.

Commit in each repository as you normally would:

```sh
cd alpha/api
git add . && git commit -m "feat: add the search endpoint"
```

## See the whole change

```sh
winter workspace status alpha
winter workspace diff alpha
```

## Stay up to date

```sh
winter workspace pull alpha                   # from the feature branch
winter workspace merge alpha 'origin/{main}'  # from each repository's main branch
```

`{main}` stands for the main branch of each repository, so this works when they differ. Both commands only fast-forward
unless you say otherwise: add `--merge` or, for `pull`, `--rebase` when a branch has diverged. `merge` uses the refs you
already have, so fetch first.

## Push

```sh
winter workspace push alpha
```

Only worktrees with new commits are pushed. The first push creates the feature branch.

## Continue someone else's feature

```sh
winter workspace fetch
winter workspace checkout alpha feat/search
```

`checkout` moves every worktree in `alpha` to that branch. A repository without the branch starts from its main branch.
If a worktree has changes or commits that would be lost, nothing moves at all.

## Pinned repositories

A project declared with `pinned = true` is there for reference. Its worktrees follow the main branch, and `connect`,
`checkout` and `push` leave them out.

## Results and scripts

Each command reports a result for every repository, and one repository's failure doesn't stop the others in `fetch`,
`pull`, `merge` or `push`. The exit code is 1 if any failed. Add `--json` for output a script or an agent can read.
