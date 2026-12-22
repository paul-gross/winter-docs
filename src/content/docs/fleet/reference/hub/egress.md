---
title: "winter hub egress"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "egress"
---

## `winter hub egress backfill`

Write the rows of [since, until) again, as the live export would have, without moving a cursor. The files
carry backfill in their names, each row lands in its own date's partition, and a loader keeps the copy with the
latest exported_at. A window over backfill_max_window is refused, not split.

```text
winter hub egress backfill [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--since <datetime>` (required) | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` (required) | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--dataset <text>` | Only this dataset: steps, invocations or events. Default: every configured one. |
| `--dry-run` | Count what would be written; write nothing. |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub egress reset`

Move one dataset's cursor to --to. Forward skips the window for subsequent live export, but a pass already
in progress may still write files for it; back repeats it into new files. The move is recorded as an
egress-cursor-reset event.

```text
winter hub egress reset [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dataset <text>` (required) | The dataset whose cursor moves: steps, invocations or events. |
| `--to <datetime>` (required) | The instant the cursor moves to: a bare time is read in the caller's own local time; a time with Z or an offset is that instant. Not in the future. |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub egress status`

Whether the export is on, its directory and format, each dataset's cursor and lag, the last pass and
file, the last error, and the free space.

```text
winter hub egress status [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
