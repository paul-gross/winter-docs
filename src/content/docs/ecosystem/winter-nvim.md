---
title: winter-nvim
description: A Neovim plugin that finds worktrees, shows workspace status and compares changes across repositories.
---

[winter-nvim](https://github.com/c5xlabs/winter-nvim) brings a Winter workspace into Neovim:

- **Workspaces picker**: find every Winter workspace on your machine
- **Worktrees picker**: search every worktree and standalone repository, and switch Neovim to it
- **Dashboard**: the state of every worktree, with its services beside it
- **Diff viewer**: one feature's changes in all of its repositories

It's a plugin you install for yourself, not a workspace extension, so your team doesn't need to use it.

With lazy.nvim:

```lua
{
  "c5xlabs/winter-nvim",
  dependencies = {
    "folke/snacks.nvim",
    "paul-gross/codediff.nvim", -- optional, for diffs
  },
  opts = {},
}
```

It needs Neovim 0.10 or newer and `winter` on your `PATH`. Run `:checkhealth winter` to check the installation.
`:help winter` lists every command, key and option, and the [README](https://github.com/c5xlabs/winter-nvim) shows what
you can do with it.
