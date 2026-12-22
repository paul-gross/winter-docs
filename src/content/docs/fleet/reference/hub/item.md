---
title: "winter hub item"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "item"
---

## `winter hub item create`

Author a fresh item at SOURCE, minting its resting chunk.

--body-file may be '-' to read the body from stdin, so an agent can pipe a composed
spec without shell-quoting a multi-line markdown document.

```text
winter hub item create [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--title <text>` (required) | The item's title. |
| `--body-file <text>` (required) | Path to the item's body, or '-' for stdin. |
| `--priority <choice>` | Stated priority (default normal). `--help` lists the choices. |
| `--source <text>` | Work source to author at, by id or slug (default 'hub', the one source with an editor). |
| `--urgency <text>` | The urgency the minted chunk takes, by id or slug (default: the tenant's default urgency). |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub item delete`

Withdraw the item at TOKEN (e.g. hub:&lt;n>).

```text
winter hub item delete [OPTIONS] <token>
```

| Option | Description |
| --- | --- |
| `--yes` | Skip the confirmation prompt. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub item edit`

Edit the item at TOKEN (e.g. hub:&lt;n>) in place — only the given fields change.

```text
winter hub item edit [OPTIONS] <token>
```

| Option | Description |
| --- | --- |
| `--title <text>` | Replace the title. |
| `--body-file <text>` | Replace the body from a path, or '-' for stdin. |
| `--priority <choice>` | Replace the priority. `--help` lists the choices. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
