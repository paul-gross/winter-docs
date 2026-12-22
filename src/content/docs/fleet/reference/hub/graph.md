---
title: "winter hub graph"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "graph"
---

## `winter hub graph enable`

Re-enable a retired GRAPH_ID: its name resolves to it again when it is that name's newest mint.

```text
winter hub graph enable [OPTIONS] <graph_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub graph follow-latest`

Set GRAPH_ID's follow-latest policy: true, false, or inherit.

With the policy on, a chunk on this mint moves to the newest enabled mint of the same
\*name\* at its next transition. ``inherit``, every mint's default, follows the hub's
own setting.

```text
winter hub graph follow-latest [OPTIONS] <graph_id> <value>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub graph get`

One graph's full reified definition — session pools, nodes, and edges.

```text
winter hub graph get [OPTIONS] <graph_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub graph list`

List every minted graph, newest first — name, graph_id, effective, retired.

```text
winter hub graph list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub graph mint`

Mint a graph from PATH's definition; PATH may be '-' to read stdin.

A file PATH is decoded by extension (.yaml, .yml, .json, .toml; else refused); YAML is strict — a duplicate key
is an error, 'yes' or a date stays a string. It inlines file references relative to its own directory: a 'prompt'
only when it reads as a path, every 'artifacts:' value always. Stdin is sent as is. Refusal lists every error.

```text
winter hub graph mint [OPTIONS] <path>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub graph retire`

Retire GRAPH_ID: its name no longer resolves to it; chunks already on it run on.

```text
winter hub graph retire [OPTIONS] <graph_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub graph sync`

Reconcile the hub's packaged graphs into every open tenant, minting only what changed, and report per tenant.

Idempotent; reconciles the \*\*hub's own\*\* packaged set. Exits non-zero if a graph failed to load or validate in some
tenant, or was held: its stored definition unreadable, every mint of its name retired. When to run it:
https://github.com/paul-gross/blizzard/blob/master/docs/deployment/install.md#graph-sync-after-a-deploy

```text
winter hub graph sync [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
