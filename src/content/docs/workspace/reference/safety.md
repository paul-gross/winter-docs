---
title: "Workspace safety rules"
description: "Workspace safety rules"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/safety.md"
sidebar:
  label: "Workspace safety rules"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

## Workspace safety

- Bring a feature environment up in order: `winter-workspace env create <env>`, then `winter-workspace provision <env>`,
  then `winter-workspace service up <env>`. Never run or exercise an environment that has not been provisioned.
- Never run a destructive command against a live environment you do not intend to change. Commands such as `checkout`,
  `reset --hard`, `restack`, `prune`, `env reset`, `env clean`, `env destroy`, `provision clean`, and `provision --destroy`
  can discard changes, delete data, or run configured commands. Check which targets match and try a scratch environment
  first. `env destroy` can also stop services, remove service state, and tear down nested environments and services.
- [`winter-workspace context`](/workspace/reference/) prints this Workspace version's guidance, `winter-workspace context topics` lists every
  topic, and `winter-workspace context <group>/<command>`, as in `env/create`, gives a command's details. Other documents
  cite a topic as `winter:/workspace/<topic>`.
