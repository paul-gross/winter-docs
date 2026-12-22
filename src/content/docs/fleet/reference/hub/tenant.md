---
title: "winter hub tenant"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "tenant"
---

## `winter hub tenant create`

Create a tenant named NAME — its packaged graphs minted — usable the moment this answers. A name is a label: it
is never refused for being taken, so the printed tenant id is what later verbs name it by.

```text
winter hub tenant create [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--admin <text>` | Grant this user the admin role in it. |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub tenant delete`

Delete TENANT_ID and every row it holds; it cannot be undone. The hub closes the tenant at once, so its people
and runners lose it, and removes its rows: a small tenant within this call, a large one in the background — watch
it with 'tenant list'. Asking again while a deletion is underway changes nothing. The hub's only open tenant is
refused.

```text
winter hub tenant delete [OPTIONS] <tenant_id>
```

| Option | Description |
| --- | --- |
| `--yes` | Skip the confirmation prompt. |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub tenant list`

Every tenant the hub holds, oldest first: open ones, and those whose deletion is underway with when it began.

```text
winter hub tenant list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub tenant rename`

Rename the open tenant TENANT_ID to NAME; its id does not change.

```text
winter hub tenant rename [OPTIONS] <tenant_id> <name>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
