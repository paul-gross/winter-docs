---
title: winter-context
description: Shared engineering rules for Winter's own applications, and a model for a rules repository of your own.
---

[winter-context](https://github.com/c5xlabs/winter-context) holds the engineering rules that Winter's own repositories
share. Agents read them while they design and write code, and reviewers cite them by id. It covers:

- **Architecture**: how applications are structured and where their boundaries are
- **Standards**: how tests are written, and when they prove a change
- **Documentation**: what a repository's README contains
- **Releases**: how products are versioned, packaged and published

The rules are specific to Winter, so you probably don't want them in your workspace. What's worth copying is the form: a
repository of short pages, an index that says when to read each one, and a stable id for each rule.

## Make your own

Create a repository with an `index.md` and a `winter-ext.toml`:

```toml
name = "team-context"
description = "Our engineering rules — read when designing, writing or reviewing code."
load = "lazy"
```

Then add it to your workspace:

```sh
winter workspace repo add https://github.com/you/team-context.git --standalone --name team-context
winter workspace setup
```

Once your `AGENTS.md` [imports the list of extensions](/workspace/extensions/#let-agents-see-the-context), agents see
the description in every session and open the index when it applies.

## The archived version

An earlier repository of the same name, [paul-gross/winter-context](https://github.com/paul-gross/winter-context), also
covered how work is delivered and how skills and agents are packaged. It's archived. The [Conventions](/conventions/)
pages describe that version.
