---
title: "winter hub runner-host"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "runner-host"
---

## `winter hub runner-host add`

Add a host under NAME; prints its hub-minted id and bearer token exactly once.

The host stays never connected until it first reports with that token. A name a live host already holds is
refused.

```text
winter hub runner-host add [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--adopt <text>` | A runner to place under the host (repeatable): refused when it is another tenant's, already under a host, or retired — and then no host is added. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner-host adopt`

Place existing runners RUNNER_IDS under host HOST_ID, all or none.

Refused for a runner of another tenant (as unknown), one already under a host, and a retired one.

```text
winter hub runner-host adopt [OPTIONS] <host_id> <runner_ids>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner-host enroll`

Issue host HOST_ID a new bearer token; prints the plaintext exactly once.

The previous token stops working immediately. Refused when HOST_ID is unknown or retired.

```text
winter hub runner-host enroll [OPTIONS] <host_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner-host get`

One host's connection, reported facts and runners, by HOST_ID — symmetric with ``runner-host list``.

```text
winter hub runner-host get [OPTIONS] <host_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner-host list`

The host registry — every added host, oldest first: its id, name, connection and runner count.

A host added but never reported shows as never-connected. Excludes a retired host unless --all.

```text
winter hub runner-host list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--all` | Include retired hosts, marked. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner-host release`

Return runners RUNNER_IDS under host HOST_ID to standing alone, keeping their ids and tokens.

A registered host then halts each one, as a runner the hub no longer holds under it.

```text
winter hub runner-host release [OPTIONS] <host_id> <runner_ids>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner-host retire`

Retire host HOST_ID — revoke its token and retire every runner under it.

Refused while any of them holds chunks unless --force, which releases them. Re-running finishes a partial
retirement. Stop the host process too: the hub refuses it from here on.

```text
winter hub runner-host retire [OPTIONS] <host_id>
```

| Option | Description |
| --- | --- |
| `--force` | Release every chunk the runners under the host hold. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner-host revoke-token`

Revoke host HOST_ID's token and issue none — it stays added, and is refused until `enroll` issues a new one.

```text
winter hub runner-host revoke-token [OPTIONS] <host_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
