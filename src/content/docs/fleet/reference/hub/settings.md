---
title: "winter hub settings"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "settings"
---

## `winter hub settings changes`

List the tenant settings' changes newest first — the rows `config changes --kind tenant_settings` prints.

```text
winter hub settings changes [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--all` | Print every change rather than the newest page. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub settings get`

Print every tenant setting, or the row of KEY. `default_urgency` is what every new chunk takes when nothing
names another.

```text
winter hub settings get [OPTIONS] [key]
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub settings set`

Set KEY to VALUE. No chunk moves; a new default decides only what is minted from then on.

```text
winter hub settings set [OPTIONS] <key> <value>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub settings unset`

Refused: no setting has a default to return to.

```text
winter hub settings unset [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
