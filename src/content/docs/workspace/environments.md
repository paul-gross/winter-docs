---
title: Feature environments
description: Create, bring up, inspect, reset and destroy the environments your work happens in.
---

An environment goes through three steps before anyone works in it, always in this order:

```sh
winter workspace env create alpha    # worktrees, branches and ports
winter workspace provision alpha     # dependencies, resources and data
winter workspace service up alpha    # running services
```

Each step can be repeated safely if your own commands can.

## Look at what you have

```sh
winter workspace env list        # every environment and its feature branch
winter workspace status          # branches, changes and sync state
winter workspace env show alpha  # layout, tracking and services of one
winter workspace dashboard       # all of it, live, in the terminal
```

## Ports

Each environment gets a block of 20 ports, starting from 4000. `alpha` starts at 4020, `beta` at 4040 and so on. The
first block is for services the whole workspace shares.

`winter workspace env export alpha` prints the environment's variables, including `WINTER_ENV` and `WINTER_PORT_BASE`.
Load them into a shell with:

```sh
eval "$(winter workspace env export alpha)"
```

If a variable gets its value from a command, `env export` shows a placeholder for it. Add `--resolve` to run the command
and print the real value, secrets included.

You can add your own. A value may do arithmetic on another variable:

```toml
[env.feature.vars]
API_PORT = "${WINTER_PORT_BASE+0}"
WEB_PORT = "${WINTER_PORT_BASE+1}"
```

## Reuse an environment

When a feature is finished, you can put its environment back on the main branch and use it again:

```sh
winter workspace fetch
winter workspace env reset alpha --dry-run
winter workspace env reset alpha
```

`env reset` moves every worktree that isn't pinned to its main branch and disconnects it from the feature branch. It
needs git 2.45 or newer. `winter workspace env clean` removes untracked files.

:::caution

`env reset`, `env clean` and `env destroy` can discard work. Read [the safety rules](/workspace/reference/safety/) and
the command's own page before you use them, or let an agent use them.

:::

## Destroy an environment

```sh
winter workspace env destroy alpha --dry-run
winter workspace env destroy alpha
```

This runs the `destroy` commands of the environment's resource and data handlers, stops the services, then removes the
worktrees. It refuses if a worktree has uncommitted changes. `--force` overrides that, and the changes are lost.
Branches and commits stay in `projects/`.

[`env destroy`](/workspace/reference/env/destroy/) lists everything it removes and keeps.
