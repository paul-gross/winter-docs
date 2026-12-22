---
title: "winter workspace env index"
description: "Look up the index of a feature environment name"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/env/index.md"
sidebar:
  label: "env index"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

`winter-workspace env index <name>` prints the port-offset index of a feature environment name. The name need not belong
to an existing environment, and nothing is recorded or written.

The answer is the index the workspace's registry records for the name; otherwise the position of the name among the
configured environment aliases; otherwise a slot hashed from the name. A hash slot is marked `(suggested)`, and the
lookup does not check whether another name already records it.

`winter-workspace env index <name> --json` prints one document with `name`, `index`, and `source`, which is `registry` or
`suggested`; an alias position is also `suggested`.

## Help

```text
Print the port-offset index for a feature env name

Usage: winter-workspace env index [OPTIONS] <NAME>

Arguments:
  <NAME>  The feature env name; it need not name an existing environment

Options:
      --json  Print the result as one JSON document
  -h, --help  Print help
```
