---
title: Extensions and agents
description: Install skills, agents and context from extensions, and give agents what they need to know.
---

An extension is a repository with a `winter-ext.toml` file. It can add skills, agents, context, lifecycle hooks and
checks to your workspace. You install one by declaring it as a standalone repository:

```sh
winter workspace repo add https://github.com/c5xlabs/winter-github.git --standalone --name winter-github
winter workspace setup
```

`setup` clones it and installs what it offers for Claude Code, Codex and OpenCode:

| Installed | Claude Code       | Codex            | OpenCode           |
| --------- | ----------------- | ---------------- | ------------------ |
| Skills    | `.claude/skills/` | `.codex/skills/` | `.opencode/skill/` |
| Agents    | `.claude/agents/` | `.codex/agents/` | `.opencode/agent/` |

Names start with the extension's prefix, so `winter-github` provides `wg-issue` and `wg-refine`.

## Let agents see the context

Winter lists each extension and its context in `AGENTS.winter.md`, but agents read that file only if your `AGENTS.md`
imports it. Winter doesn't add the import, so add this line to `AGENTS.md` once:

```md
@AGENTS.winter.md
```

Skills and agents work without it.

[The ecosystem](/ecosystem/) lists extensions you can install.

## Your own skills

Put a skill in `skills/<name>/SKILL.md` at the workspace root. `setup` installs it for all three tools with the prefix
`ws`. You can change the directory with `skills_dir` and the prefix with `prefix`.

## Write an extension

A small `winter-ext.toml` is enough:

```toml
name = "team-tools"
prefix = "tt"
description = "Our release and review skills — read when preparing a release."
load = "lazy"
```

Skills go in `skills/`, agents in `agents/`, and the page agents start from is `index.md`. `load = "lazy"` lists the
extension with its description, and an agent reads `index.md` when the description fits. `load = "eager"` puts
`index.md` in every session. Both depend on [the import](#let-agents-see-the-context).

An extension can also run scripts:

| Key                            | Runs                                 |
| ------------------------------ | ------------------------------------ |
| `hooks.on_workspace_reconcile` | On `setup`                           |
| `hooks.on_env_init`            | When an environment is created       |
| `hooks.on_env_destroy`         | Before an environment is removed     |
| `doctor`                       | As part of `winter workspace doctor` |
| `lint`                         | As part of `winter workspace lint`   |

## Models for agents

An agent names a tier such as `opus` or `sonnet`, and Winter translates it into a model for each tool. To see the
result, run:

```sh
winter workspace inspect agents
```

Change it with `[model_tiers]` for a tier, or `[agent_model_overrides]` for one agent.
[`inspect agents`](/workspace/reference/inspect/agents/) explains the order they apply in.

## Tell agents about your project

`AGENTS.md` at the workspace root is what agents read first. Winter keeps its safety rules in a marked block there, and
the rest is yours. `winter workspace context guide/walkthrough` is written for an agent: ask yours to run it, and it
will interview you and set up the project's context, provisioning and services.
