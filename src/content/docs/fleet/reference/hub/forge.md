---
title: "winter hub forge"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "forge"
---

## `winter hub forge create`

Add forge SLUG at revision 1.

```text
winter hub forge create [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--name <text>` | The forge's display name (default: SLUG). |
| `--kind <text>` (required) | The forge kind (github). |
| `--api-base <text>` (required) | The forge's HTTP API origin. |
| `--web-base <text>` | The forge's web origin (default: derived from its API origin). |
| `--attempt-timeout <number>` | Seconds each connect, send, read, or pool wait of a forge call may take (default: the hub's, 30). |
| `--retry-delays <text>` | Seconds to wait before each re-attempt at an unavailable forge, comma-separated, or 'none' for no retry (default: the hub's, 1,3). |
| `--rate-reserve-watching <integer>` | Percent of the rate limit held back from watching callers (default: 20). |
| `--rate-reserve-sweeping <integer>` | Percent of the rate limit held back from sweeping callers (default: 40). |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub forge edit`

Change only the stated fields of FORGE; a no-op keeps its revision. Refused when a field is given both a value
and its clear.

```text
winter hub forge edit [OPTIONS] <forge>
```

| Option | Description |
| --- | --- |
| `--slug <text>` | The new slug; the former one keeps resolving until claimed. |
| `--name <text>` | The new display name. |
| `--api-base <text>` | The new API origin. |
| `--web-base <text>` | The new web origin. |
| `--clear-web-base` | Derive the web origin from the API origin. |
| `--rate-reserve-watching <integer>` | Percent of the rate limit held back from watching callers (20 when unset). |
| `--rate-reserve-sweeping <integer>` | Percent of the rate limit held back from sweeping callers (40 when unset). |
| `--clear-rate-reserve-watching` | Return the watching reserve to its default. |
| `--clear-rate-reserve-sweeping` | Return the sweeping reserve to its default. |
| `--attempt-timeout <number>` | Seconds each connect, send, read, or pool wait of a forge call may take (default: the hub's, 30). |
| `--retry-delays <text>` | Seconds to wait before each re-attempt at an unavailable forge, comma-separated, or 'none' for no retry (default: the hub's, 1,3). |
| `--clear <choice>` | Clear a field back to its default; repeatable. `--help` lists the choices. |
| `--if-match <integer>` | Refuse the change unless the forge is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub forge enable`

Re-enable FORGE.

```text
winter hub forge enable [OPTIONS] <forge>
```

| Option | Description |
| --- | --- |
| `--if-match <integer>` | Refuse the change unless the forge is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub forge get`

Show FORGE by id, current slug or former slug, with the capabilities it offers, its linked records and each rate
budget's last reading.

```text
winter hub forge get [OPTIONS] <forge>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub forge list`

List forges by slug with their id, revision, state and API origin.

```text
winter hub forge list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--include-retired` | Also list retired forges. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub forge retire`

Retire FORGE, refusing while an enabled record names it.

```text
winter hub forge retire [OPTIONS] <forge>
```

| Option | Description |
| --- | --- |
| `--if-match <integer>` | Refuse the change unless the forge is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
