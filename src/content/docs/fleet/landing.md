---
title: Land work on GitHub
description: Give the hub access to a repository, so that finished work is merged and issues can be queued.
---

The hub needs three records to land work: the **forge** (GitHub), a **credential** for it, and the **repository**.

## 1. Create a token

Create a GitHub personal access token with access to the repository. A classic token with the `repo` scope is the
supported choice, because GitHub doesn't let fine-grained tokens read checks on private repositories. For an
organization, a [GitHub App](/fleet/operate/deployment/credentials/#github-app-installations) is an alternative.

## 2. Store it

```sh
printf %s "$GITHUB_TOKEN" | winter hub secret create gh-token

winter hub forge create github --kind github --api-base https://api.github.com

winter hub credential create gh-token --forge github \
	--binding github.token --secret gh-token --variant classic
```

## 3. Add the repository

```sh
winter hub repo create todo-mvc --forge github \
	--owner you --repo todo-mvc --base-branch main --credential gh-token
```

Then link it to a project:

```sh
winter hub project link default --repository todo-mvc
```

The runner needs the same repository in [its own configuration](/fleet/quick-start/#start-a-runner), and its machine
needs permission to push branches to it.

## Choose how it lands

| Policy            | What the hub does                                                      |
| ----------------- | ---------------------------------------------------------------------- |
| `merge-on-checks` | Opens a pull request and merges it when CI passes. This is the default |
| `fast-forward`    | Moves the base branch forward once CI has passed, with no pull request |
| `park`            | Opens a pull request and waits for a person to merge it                |

```sh
winter hub repo edit todo-mvc --policy park
```

`park` is a good way to start. A repository without CI is escalated to you instead of merged, unless you allow it with
`--allow-no-ci`. [Delivery policy](/fleet/operate/deployment/delivery-policy/) covers the details, including the shape
of the commit history.

## Queue GitHub issues

Add the repository's issues as a work source, and link it to the project:

```sh
winter hub source create todo-mvc --provider github --locator you/todo-mvc \
	--forge github --credential gh-token
winter hub project link default --source todo-mvc
```

Now you can turn an issue into a chunk and promote it:

```sh
winter hub chunk ingest todo-mvc#12
winter hub chunk promote ch_01…
```

[Work sources](/fleet/operate/deployment/work-sources/) explains labels and closing issues.
