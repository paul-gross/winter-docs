---
title: Provisioning
description: Declare how an environment gets its dependencies, resources and data.
---

Provisioning turns fresh worktrees into something that runs. You declare the commands once, and Winter runs them for
each environment:

```sh
winter workspace provision alpha
```

## The three stages

| Stage        | For                                  | Example                      |
| ------------ | ------------------------------------ | ---------------------------- |
| `dependency` | What the code needs to build and run | `npm ci`                     |
| `resource`   | What it needs to exist               | Create a database            |
| `data`       | What it needs to contain             | Migrate, then load seed data |

They always run in that order.

## Declare a handler

```toml
[[provision.dependency]]
name = "api-deps"
scope = "feature-environment"
project = "api"
apply = "npm ci"

[[provision.resource]]
name = "database"
scope = "feature-environment"
apply = "createdb app_$WINTER_ENV"
destroy = "dropdb --if-exists app_$WINTER_ENV"

[[provision.data]]
name = "seed"
scope = "feature-environment"
project = "api"
apply = "npm run migrate && npm run seed"
reset = "npm run db:reset && npm run seed"
```

- `apply` is what `provision` runs. Make it safe to run twice.
- `destroy` undoes it. `env destroy` runs it before removing an environment, but only for resource and data handlers
  that aren't workspace-scope.
- `reset` starts again from nothing. Without one, Winter runs `destroy` and then `apply`.
- `clean` removes leftovers such as caches, only when you run [`provision clean`](/workspace/reference/provision/clean/)
  with `--confirm-clean`.
- `required_services`, on a resource or data handler, names services that must be running first. Winter starts them.

Commands run in `sh`, with the environment's [variables](/workspace/environments/#ports) set.

## Scope

`scope` decides how often a handler runs and where it starts:

| Scope                 | Runs                                   | In                                                          |
| --------------------- | -------------------------------------- | ----------------------------------------------------------- |
| `workspace`           | Once, before any environment           | The workspace root                                          |
| `feature-environment` | Once in each environment               | The environment, or its `project` directory if you name one |
| `feature-worktree`    | In each repository of each environment | That worktree                                               |

## Run part of it

```sh
winter workspace provision alpha --dry-run             # show what would run
winter workspace provision alpha --stage dependency    # one stage
winter workspace provision alpha --name feature.seed   # one handler
winter workspace provision alpha --stage data --reset  # start the data again
```

Nothing asks for confirmation, so use `--dry-run` before `--reset` or `--destroy`. Winter won't destroy or reset a
workspace-scope handler unless you name it, because every environment shares it.

The [command reference](/workspace/reference/provision/) has every option.
