---
title: Services
description: Run a copy of your application in every environment, with Docker, process-compose or tmux.
---

A service provider runs your application's processes. Winter has three built in, and you can use more than one:

| Provider          | Runs                      | Configured in                                        |
| ----------------- | ------------------------- | ---------------------------------------------------- |
| `docker`          | Containers, with Compose  | `.winter/config/service-docker/config.toml`          |
| `process-compose` | Processes on your machine | `.winter/config/service-process-compose/config.toml` |
| `tmux`            | Processes in tmux panes   | `.winter/config/service-tmux/config.toml`            |

Creating the file turns the provider on. The [quick start](/workspace/quick-start/#5-run-a-service) has a working Docker
example.

:::caution[process-compose and tmux in 0.1.0-rc.1]

In this version, these two providers start services with a command from the older Python CLI, which `winter` refuses in
a new workspace. Services under process-compose then fail to start, and tmux makes the same call. Use Docker for now.

:::

## Everyday commands

```sh
winter workspace service up alpha            # start everything and wait until it is ready
winter workspace service up alpha/api        # start one service
winter workspace service status alpha
winter workspace service logs alpha/api --follow
winter workspace service restart alpha/api
winter workspace service down alpha
```

`restart` keeps the configuration a container already has. After you change a value, run `service up` again.

## Shared services

Some services are the same for every environment, such as a database server that holds a database for each. Declare
those with `scope = "workspace"` and address them as `workspace`:

```sh
winter workspace service up workspace
```

With Docker, put them in a second compose file and name it in `workspace_compose_file`.

## Ports

With Docker, each feature service gets one port, in the order you declare them. Winter passes it to the compose file as
`WSD_PORT_<NAME>`, with the name in uppercase. Changing the order moves the ports.

Every provider can use [`WINTER_PORT_BASE`](/workspace/environments/#ports) and the variables you define.

## More detail

[Choose and activate a service provider](/workspace/reference/guide/service-orchestration/) has every key of all three
providers. If a service won't start, run `winter workspace doctor`, which checks that Docker and the other tools are
available.
