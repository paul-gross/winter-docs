---
title: "winter hub logout"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "logout"
---

## `winter hub logout`

Log out of the hub — deletes the locally stored session token and
revokes it at the hub, so it stops resolving even if it leaked. A no-op (locally)
if never logged in; the revoke call is best-effort (a hub already unreachable, or
an already-expired session, does not block the local cleanup).

```text
winter hub logout [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
