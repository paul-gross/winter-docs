---
title: "winter hub runner"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "runner"
---

## `winter hub runner add`

Add a runner under NAME; prints its hub-minted id and bearer token exactly once.

The runner stays never connected until it first registers with that token; from then on its
own configured name replaces NAME. Names need not be unique. `winter-fleet runner init` adds a
runner and installs its token in one step.

```text
winter hub runner add [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--project <text>` | A project the runner serves, by id or slug (repeatable). Without it, the runner serves the tenant's project when the tenant holds one, and none when it holds several. |
| `--host <text>` | Add the runner under this host (an `hs_` id from `blizzard hub runner-host list`); refused when it is unknown or retired. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner enroll`

Rotate RUNNER_ID's bearer token; prints the new plaintext exactly once.

The previous token, the one `add` issued included, stops working immediately. Refused when
RUNNER_ID is unknown or retired — `reinstate` it first.

```text
winter hub runner enroll [OPTIONS] <runner_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner get`

One runner's connection and paused state, by RUNNER_ID — symmetric with ``runner list``.

```text
winter hub runner get [OPTIONS] <runner_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner list`

The fleet registry — every added runner, oldest first: its id, name, connection and paused state.

A runner added but never registered shows as never-connected. Excludes a retired runner
unless --all.

```text
winter hub runner list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--all` | Include retired runners, marked. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner next`

The chunk RUNNER_ID reaches for next, and each chunk it passes on the way with its urgency and why — the hub's
best account from what it holds of the runner, not a promise of what the runner claims.

```text
winter hub runner next [OPTIONS] <runner_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner pause`

Pause runner RUNNER_ID — it stops claiming new work; in-flight chunks run on.

```text
winter hub runner pause [OPTIONS] <runner_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner reinstate`

Reinstate retired runner RUNNER_ID — it stays unenrolled; `enroll` it afresh.

```text
winter hub runner reinstate [OPTIONS] <runner_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner resume`

Resume paused runner RUNNER_ID — it claims work again on its next pull.

```text
winter hub runner resume [OPTIONS] <runner_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner retire`

Retire runner RUNNER_ID — revoke its token and refuse its claims and registrations.

Refused while it holds chunks unless --force, which releases them. Re-running
finishes a partial release. Stop the runner process too: the hub refuses it from here on.

```text
winter hub runner retire [OPTIONS] <runner_id>
```

| Option | Description |
| --- | --- |
| `--force` | Release every chunk the runner still holds. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub runner revoke-token`

Revoke runner RUNNER_ID's token — it stays added, and is refused until re-enrolled.

```text
winter hub runner revoke-token [OPTIONS] <runner_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
