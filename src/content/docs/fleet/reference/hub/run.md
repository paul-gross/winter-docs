---
title: "winter hub run"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "run"
---

## `winter hub run get`

One run's full detail — identity, derived outcome, and, per finding set it
delivered, the added/observed/gone entries its own artifact published.

```text
winter hub run get [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub run list`

List every run minted in --since/--until, newest first — both default to the
last 24 hours ending now.

```text
winter hub run list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--since <datetime>` | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
