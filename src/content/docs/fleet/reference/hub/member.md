---
title: "winter hub member"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "member"
---

## `winter hub member grant`

Give the member USER_ID the role ROLE in the tenant, or change the one they hold. USER_ID is a user id, never a
username or an email; one who is not yet a member needs an invitation — a hub administrator may grant them
directly. Nobody changes their own role, and the tenant's last admin keeps theirs.

```text
winter hub member grant [OPTIONS] <user_id> <role>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub member list`

Every member of the tenant: user id, username, role, email, and whether they are also a hub administrator.

```text
winter hub member list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub member revoke`

Revoke USER_ID's membership in the tenant. Nobody revokes their own, and the tenant's last admin keeps theirs.

```text
winter hub member revoke [OPTIONS] <user_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
