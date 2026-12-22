---
title: "winter hub secret"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "secret"
---

## `winter hub secret create`

Store a new secret NAME, its value read from stdin — never an argument.

Refused for a name that already exists — replace it with `secret set`. Trailing CR/LF is
stripped; an empty value is refused.

```text
winter hub secret create [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub secret enable`

Re-enable a retired NAME.

```text
winter hub secret enable [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub secret get`

Show NAME's metadata — revision, who replaced it and when. Never its value.

```text
winter hub secret get [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub secret list`

List secrets — name, revision, retired. Never a value.

```text
winter hub secret list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--include-retired` | Also list retired secrets. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub secret retire`

Retire NAME — a reversible brake; a retired secret cannot be replaced.

Refused while an active record still uses it; the refusal names those records.

```text
winter hub secret retire [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub secret set`

Replace NAME's value, read from stdin — never an argument.

Refused for a name that does not exist — create it with `secret create`. Trailing CR/LF is
stripped; an empty value is refused.

```text
winter hub secret set [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
