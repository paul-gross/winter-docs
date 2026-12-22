---
title: "winter hub flow"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "flow"
---

## `winter hub flow get`

Show one flow: its open turn, the chunks in line with their place, and its last verdict and landing.

With --record, the flow's record instead — every submission, turn, landing and withdrawal, newest first, up to
--limit entries.

```text
winter hub flow get [OPTIONS] <flow_id>
```

| Option | Description |
| --- | --- |
| `--record` | Print the flow's record, newest first, instead. |
| `--limit <integer>` | With --record, the most entries to print. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub flow list`

List the tenant's flows: each branch's open turn, the chunks in line with their place, and its last verdict
and landing.

Shows only flows with a chunk in line or a change in the last 48 hours unless --all.

```text
winter hub flow list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--all` | Every flow, not only those with a chunk in line or a change in the last 48 hours. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
