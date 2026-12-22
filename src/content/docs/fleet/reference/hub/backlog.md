---
title: "winter hub backlog"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "backlog"
---

## `winter hub backlog get`

Show the whole backlog, front first, at its whole-list positions.

```text
winter hub backlog get [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub backlog move`

Move CHUNK_ID to the place one form names in the backlog, whole list counted.

Name exactly one: --front, --after, --before, --between or --gap.
No other chunk changes place. Refused when CHUNK_ID or a chunk it is placed against is
not in the backlog, a ready chunk included.

```text
winter hub backlog move [OPTIONS] <chunk_id> [removed_position]
```

| Option | Description |
| --- | --- |
| `--front` | Place CHUNK_ID at the front. |
| `--after <text>` | Place CHUNK_ID right after CHUNK. |
| `--before <text>` | Place CHUNK_ID right before CHUNK. |
| `--between <text>` | Place CHUNK_ID somewhere between AFTER and BEFORE, which need not be neighbours. Refused when BEFORE stands ahead of AFTER. |
| `--gap <text>` | Place CHUNK_ID between the neighbours LEFT and RIGHT, '-' for the front or the end. Refused, with nothing moved, when they are no longer neighbours. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub backlog set`

Replace the whole backlog order with CHUNK_IDS, front to back.

Backlog chunks not named keep their relative order after the named ones. Refused when an
id is not in the backlog (a ready chunk included) or repeats.

```text
winter hub backlog set [OPTIONS] <chunk_ids>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
