---
title: "winter hub events"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "events"
---

## `winter hub events`

Read the operational event feed — the event log unified with open escalations,
newest first. ``--json`` prints the raw response, ``detail`` included.

One call reads one page, 200 rows unless ``--limit`` says otherwise; a page that has more
prints its next cursor for ``--cursor``. ``--all`` reads every page instead.

```text
winter hub events [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--severity <choice>` | Only this severity. `--help` lists the choices. |
| `--runner <text>` | Only events from this runner. |
| `--chunk <text>` | Only events about this chunk. |
| `--since <datetime>` | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--kind <text>` | Only events of this exact kind; needs-human reads only the escalations. |
| `--limit <integer>` | Rows per page (1-1000, default 200). |
| `--cursor <text>` | Resume from a prior page's next cursor; one call reads one page. |
| `--all` | Read every page, newest first. |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
