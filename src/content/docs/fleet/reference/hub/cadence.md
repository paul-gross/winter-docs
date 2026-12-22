---
title: "winter hub cadence"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "cadence"
---

## `winter hub cadence chore add`

Add chore KEY to cadence SLUG, running --routine over its default scope unless --scope or --all-scopes.

```text
winter hub cadence chore add [OPTIONS] <slug> <key>
```

| Option | Description |
| --- | --- |
| `--routine <text>` (required) | The routine the chore runs, by slug. |
| `--scope <text>` | Run over this scope slug; repeatable. |
| `--all-scopes` | Run over every scope linked to the routine. |
| `--mode <choice>` | The run mode; full when unstated. `--help` lists the choices. |
| `--note <text>` | A note each run's charge carries. |
| `--hold` | Leave each minted chunk not ready rather than promoting it. |
| `--urgency <text>` | The urgency the chore's runs take over its routine's default, by id or slug; without one they take the routine's. |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub cadence chore edit`

Change chore KEY of cadence SLUG; only the options given change, and the chore keeps its id.

```text
winter hub cadence chore edit [OPTIONS] <slug> <key>
```

| Option | Description |
| --- | --- |
| `--routine <text>` | The routine the chore runs, by slug. |
| `--scope <text>` | Run over this scope slug; repeatable. |
| `--all-scopes` | Run over every scope linked to the routine. |
| `--default-scope` | Run over the routine's default scope. |
| `--mode <choice>` | The run mode. `--help` lists the choices. |
| `--note <text>` | A note each run's charge carries. |
| `--hold`, `--promote` | Leave each minted chunk not ready, or promote it. |
| `--urgency <text>` | The urgency the chore's runs take over its routine's default, by id or slug; without one they take the routine's. |
| `--clear-urgency` | Clear the chore's urgency, so its runs take the routine's. |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub cadence chore remove`

Remove chore KEY from cadence SLUG; adding the key back later mints a new chore.

```text
winter hub cadence chore remove [OPTIONS] <slug> <key>
```

| Option | Description |
| --- | --- |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub cadence create`

Create a cadence whose slug is SLUG, with no chores yet; it states a schedule, a spacing, or both.

SLUG is the cadence's immutable handle within its project.

```text
winter hub cadence create [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--name <text>` | The cadence's display name; defaults to the slug. |
| `--cron <text>` | A five-field cron expression, read as wall-clock time in --zone. |
| `--zone <text>` | The IANA time zone --cron is read in. |
| `--spacing <text>` | The least time between an errand's runs: a whole number and m, h, or d. |
| `--anchor <choice>` | What --spacing counts from; started when unstated. `--help` lists the choices. |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub cadence edit`

Change cadence SLUG's name, schedule, spacing, or anchor; only the options given change, and its slug never
changes.

```text
winter hub cadence edit [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--name <text>` | The cadence's display name. |
| `--cron <text>` | A five-field cron expression; the stored zone is kept unless --zone. |
| `--zone <text>` | The IANA time zone; the stored cron is kept unless --cron. |
| `--no-schedule` | Clear the schedule. |
| `--spacing <text>` | The least time between an errand's runs: a whole number and m, h, or d. |
| `--anchor <choice>` | What the spacing counts from. `--help` lists the choices. |
| `--no-spacing` | Clear the spacing, and the anchor with it. |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub cadence enable`

Re-enable a retired cadence SLUG.

```text
winter hub cadence enable [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub cadence errands`

Cadence SLUG's errands — each chore over each scope — with its state, its last run, and when it is next due.

A due errand mints on the next pass; due_at is empty while an errand is running or stopped.

```text
winter hub cadence errands [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub cadence get`

One cadence's whole record — its rhythm, its chores with their ids, and its attention.

```text
winter hub cadence get [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub cadence list`

List every cadence — its id, slug, name, rhythm, chore count, and attention.

Excludes a retired cadence unless --include-retired.

```text
winter hub cadence list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--include-retired` | Include retired cadences. |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub cadence retire`

Retire cadence SLUG — a reversible brake: a retired cadence mints nothing.

```text
winter hub cadence retire [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
