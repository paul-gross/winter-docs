---
title: "winter workspace service"
description: "Service commands"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/service.md"
sidebar:
  label: "service"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

The `service` commands act on the services of a workspace, through the service providers its configuration activates. A
provider is active when `.winter/config/service-<backend>/config.toml` exists and this version has that provider built
in.

- Read [`winter-workspace context service/status`](/workspace/reference/service/status/) to report the state of the services.
- Read [`winter-workspace context service/up`](/workspace/reference/service/up/) to start services.
- Read [`winter-workspace context service/down`](/workspace/reference/service/down/) to stop services.
- Read [`winter-workspace context service/restart`](/workspace/reference/service/restart/) to restart services.
- Read [`winter-workspace context service/logs`](/workspace/reference/service/logs/) to print or follow the logs of services.

## Help

```text
Start, stop and inspect services

Usage: winter-workspace service [COMMAND]

Commands:
  down     Stop services in the matched scopes [aliases: stop]
  logs     Print the logs of matched services
  restart  Restart matched services
  status   Report the state of matched services
  up       Start services in the matched scopes [aliases: start]

Options:
  -h, --help  Print help
```
