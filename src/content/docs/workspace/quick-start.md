---
title: Quick start
description: Create a workspace, add your repositories, and run a service in a feature environment.
---

This takes you from an empty directory to an environment with a service running in it. You need git, Docker with the
Compose plugin, and [`winter`](/winter/install/).

## 1. Create the workspace

```sh
winter use workspace 0.1.0-rc.1

mkdir my-workspace && cd my-workspace
git init
winter workspace init
```

`init` writes `.winter/config.toml`, which pins this version for everyone who uses the workspace, and puts safety rules
for agents in `AGENTS.md`.

## 2. Add your repositories

```sh
winter workspace repo add https://github.com/you/api.git --name api
winter workspace repo add https://github.com/you/web.git --name web
winter workspace setup
```

`repo add` edits the configuration only. `setup` clones the repositories into `projects/`. If a repository's main branch
isn't `main`, add `--main-branch <branch>`.

## 3. Create an environment

```sh
winter workspace env create alpha
winter workspace status alpha
```

You now have `alpha/api` and `alpha/web`, each a git worktree on a branch named `alpha`. Do your work there and leave
`projects/` alone.

## 4. Provision it

Tell Winter how to install the API's dependencies by adding this to `.winter/config.toml`. Use your own command:

```toml
[[provision.dependency]]
name = "api-deps"
scope = "feature-environment"
project = "api"
apply = "npm ci"
```

`project` must match the name you gave the repository. Then run it:

```sh
winter workspace provision alpha
```

## 5. Run a service

Create `.winter/config/service-docker/config.toml`. Its presence turns on the Docker provider:

```toml
environment_compose_file = "compose.yaml"

[[service]]
name = "api"
```

Beside it, create `compose.yaml`. This example serves an empty web server; replace it with your application:

```yaml
services:
  api:
    image: busybox:1.37
    command: ["httpd", "-f", "-p", "80"]
    ports:
      - "${WSD_PORT_API}:80"
```

Winter sets `WSD_PORT_API` differently in each environment, so the same file works for all of them:

```sh
winter workspace service up alpha
winter workspace service status alpha
```

`alpha` starts its ports at 4020, so the service answers at `http://localhost:4020`. The example has no page to serve
and returns 404.

## 6. Add a second environment

```sh
winter workspace env create beta
winter workspace provision beta
winter workspace service up beta
```

Both now run side by side, and `beta` answers on port 4040. Open an agent in each directory and give them different
work.

## 7. Clean up

```sh
winter workspace env destroy beta
```

This stops the services and removes the worktrees. It refuses while a worktree has uncommitted changes, and the `beta`
branches stay in `projects/`.

## Next

- [Move a feature through git](/workspace/git/) in several repositories
- [Declare databases and seed data](/workspace/provisioning/)
- [Add skills and agents](/workspace/extensions/) from an extension
- Commit the workspace so your team can clone it and run `winter workspace setup`. First,
  [ignore the files that are only yours](/workspace/layout/#the-definition)
