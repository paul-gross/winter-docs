---
title: "winter hub admin"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "admin"
---

## `winter hub admin grant`

Make USER_ID a hub administrator; it grants nothing inside any tenant by itself.

```text
winter hub admin grant [OPTIONS] <user_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub admin list`

Every hub administrator: user id, username, email.

```text
winter hub admin list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub admin revoke`

Revoke USER_ID's hub administrator role; the hub's last one keeps theirs.

```text
winter hub admin revoke [OPTIONS] <user_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub admin settings apply`

Apply a settings document FILE.

```text
winter hub admin settings apply [OPTIONS] <file>
```

| Option | Description |
| --- | --- |
| `--dry-run` | Show what would change and write nothing. |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub admin settings changes`

List settings changes, newest first.

```text
winter hub admin settings changes [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--all` | Print every change rather than the newest page. |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub admin settings export`

Export the settings document as TOML (or JSON with --json).

```text
winter hub admin settings export [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub admin settings get`

Show all settings, or the row for KEY.

```text
winter hub admin settings get [OPTIONS] [key]
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub admin settings set`

Set KEY to VALUE, a TOML value.

```text
winter hub admin settings set [OPTIONS] <key> <value>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub admin settings unset`

Return KEY to its default.

```text
winter hub admin settings unset [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
