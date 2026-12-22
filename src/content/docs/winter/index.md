---
title: Winter
description: The winter launcher installs the Winter components and runs the version each project selects.
---

`winter` is a small program that installs the other Winter components and runs the version each project selects. You
install it once. After that, `winter workspace`, `winter hub` and `winter runner` each run the selected release of that
component, with your arguments passed through unchanged.

These pages describe Winter 0.3.0.

## Why a launcher?

Two projects on one machine often need different versions of a tool. With `winter`, a workspace pins the version it was
built with, and everyone who works in it, agents included, runs that version. Installing a new release never changes
what an existing project runs until its selection changes.

## What happens when you run a command

```sh
winter workspace status
```

1. `winter` finds the [selected version](/winter/versions/) of `workspace` for the current directory.
2. If that release isn't in the cache, it downloads and verifies it.
3. It replaces itself with that release's program.

If nothing selects a version, the first run installs the latest stable release and saves it as your default. Later runs
use the saved version and don't look for newer ones.

## Next

- [Install winter](/winter/install/)
- [Choose versions](/winter/versions/) for yourself, a directory or a workspace
- [Commands](/winter/commands/) and [configuration](/winter/configuration/)
