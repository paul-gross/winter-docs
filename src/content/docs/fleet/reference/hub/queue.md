---
title: "winter hub queue"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "queue"
---

## `winter hub queue get`

Show the whole ready queue, front first.

```text
winter hub queue get [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub queue move`

Move CHUNK_ID to the place one form names in the ready queue, whole list counted.

Name exactly one: --front, --after, --before, --between or --gap.
No other chunk changes place. Refused when CHUNK_ID or a chunk it is placed against is
not ready, a backlog chunk included.

```text
winter hub queue move [OPTIONS] <chunk_id> [removed_position]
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

## `winter hub queue set`

Replace the whole ready-queue order with CHUNK_IDS, front to back.

Ready chunks not named keep their relative order after the named ones. Refused when an
id is not ready (a backlog chunk included) or repeats.

```text
winter hub queue set [OPTIONS] <chunk_ids>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
