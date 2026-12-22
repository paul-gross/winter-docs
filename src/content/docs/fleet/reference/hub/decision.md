---
title: "winter hub decision"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "decision"
---

## `winter hub decision list`

List open decisions awaiting a human (gate surfacing), or only one project's.

```text
winter hub decision list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub decision resolve`

Resolve an open decision by picking CHOICE; the chunk then moves on along that choice.

Only the first resolution counts: a later one is refused and told who already resolved.
Refused too when CHOICE is not one of the decision's choices, or the decision was closed
undecided by a restart or by its chunk ending.

```text
winter hub decision resolve [OPTIONS] <decision_id> <choice>
```

| Option | Description |
| --- | --- |
| `--note <text>` | A note binding every later session on the chunk, as an answer does. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
