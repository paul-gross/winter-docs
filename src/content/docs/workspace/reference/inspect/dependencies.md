---
title: "winter workspace inspect dependencies"
description: "Print the module dependency graph"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/inspect/dependencies.md"
sidebar:
  label: "inspect dependencies"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

`winter-workspace inspect dependencies` prints the module dependency graph: each extension of the workspace that declares a
`winter-ext.toml`, with the module names its `requires` lists. It reads the workspace and writes nothing.

Modules are sorted by name, bytewise. Each line is `<name> → <requires>`, the requires joined by `, ` as the manifest
declares them, in its order and with any name that matches no module; a module that requires nothing prints `—`. With no
module it prints `no modules with a winter-ext.toml found`.

A module whose manifest does not load is left out of the graph and warned about on stderr, naming it, without `-v`.

## Options

- `--json` prints one line holding an object of each module name to the array of the names it requires; `{}` with no
  module.

## Exits

Every run that loads the workspace configuration exits 0, a skipped module included. A configuration that does not load
exits 1 and writes nothing to stdout.

## Help

```text
Print the module dependency graph of the workspace

Usage: winter-workspace inspect dependencies [OPTIONS]

Options:
      --json  Print the graph as one JSON object of each module to the modules it requires
  -h, --help  Print help
```
