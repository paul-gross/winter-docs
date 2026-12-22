---
title: Ecosystem
description: Extensions and companion tools for Winter, and which of them are ready to use as they are.
sidebar:
  label: Overview
---

Winter Workspace is built to be extended. These projects are maintained alongside it.

## Install and use

| Project                                    | What it adds                                                       |
| ------------------------------------------ | ------------------------------------------------------------------ |
| [winter-github](/ecosystem/winter-github/) | An extension with skills that write and refine GitHub issues       |
| [winter-nvim](/ecosystem/winter-nvim/)     | A Neovim plugin that finds worktrees and shows changes across them |

## Read, copy and adapt

These carry their maintainer's way of working. You can install them as they are, but most teams will want to fork them
or use them as a model.

| Project                                        | What it shows                                             |
| ---------------------------------------------- | --------------------------------------------------------- |
| [winter-workflow](/ecosystem/winter-workflow/) | Skills and agents for planning, building and reviewing    |
| [winter-context](/ecosystem/winter-context/)   | Shared engineering rules that agents and reviewers follow |

[Conventions](/conventions/) explains the ideas behind them.

## Write your own

[Extensions and agents](/workspace/extensions/#write-an-extension) covers what an extension can contain. The service
providers for Docker, process-compose and tmux used to be extensions, and are now
[part of Winter Workspace](/workspace/services/).
