---
title: "Record an application's services"
description: "Record an application's services"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/guide/service-discovery.md"
sidebar:
  label: "Record an application's services"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

Find what the application needs running, and settle with the user where each service is declared. First run
`winter-workspace service catalog`, which lists the declared services, and work only on what it lacks. With no active
provider it lists none and says so under `error`.

Offer to research the repositories (compose files, process manifests, start scripts, setup sections of README files) and
confirm the findings with the user, or ask for the services one at a time.

## What to record

Each service is declared in the configuration of one provider, with:

- **Name:** unique across providers. With several providers active, a name that two of them declare is refused before
  any action.
- **Scope:** the workspace, for a service that all feature environments share, or the feature environment, for one
  that each environment runs for itself.
- **Provider:** which backend runs it. [`winter-workspace context guide/service-orchestration`](/workspace/reference/guide/service-orchestration/) says how a provider is
  chosen and activated, and which backends this version holds.

When this version does not hold the chosen backend, give the user the list of services with their scopes and providers,
and say that none of them is declared yet.

## Check the result

`winter-workspace service catalog` lists each declared service, a shared one as `workspace/<name>` and a per-environment
one as `*/<name>`.

Return to [`winter-workspace context guide/walkthrough`](/workspace/reference/guide/walkthrough/) for any step left.
