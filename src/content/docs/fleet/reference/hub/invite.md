---
title: "winter hub invite"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "invite"
---

## `winter hub invite create`

Invite --email into the tenant as --role and print the invitation's link. The link is shown this once — the hub
keeps only its hash, so it cannot be printed again — and the hub sends no mail: hand it to the person yourself.

```text
winter hub invite create [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--email <text>` (required) | The one address that may accept the invitation. |
| `--role <choice>` (required) | The role it admits as. `--help` lists the choices. |
| `--expires <integer>` | Whole days the invitation stays live. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub invite list`

Every invitation of the tenant, oldest first: email, role, state (live, accepted by whom, expired, revoked),
who issued it — never its link.

```text
winter hub invite list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub invite revoke`

Revoke INVITATION_ID, live or expired, so its link admits nobody; an accepted one stays accepted.

```text
winter hub invite revoke [OPTIONS] <invitation_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
