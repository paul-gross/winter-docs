---
title: "winter workspace context"
description: "The context command"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/context.md"
sidebar:
  label: "context"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

[`winter-workspace context`](/workspace/reference/) prints the root of this version's guidance, and `winter-workspace context <TOPIC>` prints one
topic; `winter-workspace context topics` lists every topic with its title. A TOPIC is an id matched exactly, as in
`env/index`; an id that no topic holds ends the command with an error and prints nothing on stdout. The command reads no
workspace and no file, so it runs the same in any directory.

With `--json` the topic is one document: its id, title, text, and the ids it references in order.

Other documents cite a topic as `winter:/workspace/<id>`; the `workspace` segment names this product and is never part
of the id, so read it with `winter-workspace context <id>`.

## Help

```text
Read built-in guidance or list topics with 'context topics'

Usage: winter-workspace context [OPTIONS] [TOPIC]

Arguments:
  [TOPIC]  The id of the topic, as `context topics` lists it

Options:
      --json  Print the topic as one JSON document
  -h, --help  Print help
```
