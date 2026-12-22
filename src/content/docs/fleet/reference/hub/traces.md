---
title: "winter hub traces"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "traces"
---

## `winter hub traces replay`

Export again every step that closed and chunk that finished in [since, until). Spans keep the ids they
were first exported with, so the trace backend can drop duplicates, and ongoing export is unaffected. A range
over the hub's replay_max_window is sent in windows; a failure names the --since to resume from.

```text
winter hub traces replay [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--since <datetime>` (required) | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` (required) | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--dry-run` | Count what would be told; export nothing. |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub traces status`

Whether tracing is on, the endpoint's origin, the cursor and its lag, the last export, and the
last error. A credential in the endpoint is never shown.

```text
winter hub traces status [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
