---
title: "winter hub analytics"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "analytics"
---

## `winter hub analytics events`

List the transcript events matching the given filters: one page by default, or
every match streamed as NDJSON to stdout under ``--ndjson``.

```text
winter hub analytics events [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--graph <text>` | Scope to one workflow graph. |
| `--source <text>` | Scope to one work source, by id or slug, or hub. |
| `--since <datetime>` | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--extractor-version <text>` | The event-extraction version to read (defaults to the current version). |
| `--kind <text>` | Narrow to one event kind. |
| `--tool <text>` | Narrow to one tool name. |
| `--subject-prefix <text>` | Narrow to subjects with this prefix. |
| `--node <text>` | Narrow to one node id. |
| `--harness-id <text>` | Narrow to one harness family. |
| `--harness-version <text>` | Narrow to one harness version. |
| `--model <text>` | Narrow to one model. |
| `--effort <text>` | Narrow to one effort level, in the harness's own name; unrecorded effort matches no value. Hold --harness-id fixed when comparing levels. |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--cursor <text>` | Resume from a prior page's next_cursor; one call reads one page. |
| `--limit <integer>` | Max rows in one page (1-1000, default 200). Illegal with --ndjson. |
| `--ndjson` | Stream every matching event as NDJSON to stdout, unpaged. Incompatible with --json/--cursor/--limit. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub analytics re-derive`

Re-derive transcript analytics now for one segment, one chunk, or every candidate
(neither option given), while the hub keeps serving. Prints how many segments were
derived and how many remain; when some remain, running it again continues. A segment
that is not visible derives nothing.

```text
winter hub analytics re-derive [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--segment <text>` | Force one visible segment, regardless of its candidacy. |
| `--chunk <text>` | Every candidate segment of one chunk. |
| `--limit <integer>` | Cap on segments derived by one call. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub analytics summary`

Read one of the canned counts or operational rollups.

Only spend-chunks pages or streams; counts-files alone takes --limit as a top-N.
A filter DATASET does not take is refused.

```text
winter hub analytics summary [OPTIONS] <dataset>
```

| Option | Description |
| --- | --- |
| `--graph <text>` | Scope to one workflow graph. |
| `--source <text>` | Scope to one work source, by id or slug, or hub. |
| `--since <datetime>` | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--extractor-version <text>` | The event-extraction version to read (defaults to the current version). |
| `--kind <text>` | Narrow to one event kind. |
| `--tool <text>` | Narrow to one tool name. |
| `--subject-prefix <text>` | Narrow to subjects with this prefix. |
| `--node <text>` | Narrow to one node id. |
| `--harness-id <text>` | Narrow to one harness family. |
| `--harness-version <text>` | Narrow to one harness version. |
| `--model <text>` | Narrow to one model. |
| `--effort <text>` | Narrow to one effort level, in the harness's own name; unrecorded effort matches no value. Hold --harness-id fixed when comparing levels. |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--cursor <text>` | Resume from a prior page's next_cursor (spend-chunks only); one call reads one page. |
| `--limit <integer>` | spend-chunks: max rows in one page (1-1000, default 200). counts-files: return only the top N paths by count, with complete counts (no default). Illegal with --ndjson. |
| `--ndjson` | Stream spend-chunks as NDJSON to stdout, unpaged (spend-chunks only). Incompatible with --json/--cursor/--limit. |
| `--by-name` | Fold the rows of every version of a graph into one row per graph name, or per graph and node name (the node and graph datasets only). |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
