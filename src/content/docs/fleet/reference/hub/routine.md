---
title: "winter hub routine"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "routine"
---

## `winter hub routine create`

Mint a routine whose slug is NAME, running GRAPH_NAME with DEFAULT_SCOPE_SLUG's scope.

NAME is the routine's slug — its immutable lineage and handle; --name sets a display name that
defaults to the slug. DEFAULT_SCOPE_SLUG mints a fresh scope if unseen. GRAPH_NAME must resolve to
an enabled graph.

```text
winter hub routine create [OPTIONS] <name> <graph_name> <default_scope_slug>
```

| Option | Description |
| --- | --- |
| `--name <text>` | The routine's display name; defaults to the slug. |
| `--model <text>` | The routine's default model preference. Repeatable and ORDERED — the first entry that resolves at session mint wins. |
| `--effort <text>` | The routine's default effort. |
| `--harnesses <text>` | The routine's default harness preference. Repeatable and ORDERED — the first entry that resolves at session mint wins. |
| `--default-urgency <text>` | The urgency a run of the routine takes when nothing above it names one, by id or slug; without one a run takes the tenant's default. |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub routine edit`

Change ROUTINE_ID's display name, graph, default scope, or model/effort/harnesses/urgency defaults; only the
options given change, and its slug never changes.

A given --model or --harnesses replaces the whole ordered list.

```text
winter hub routine edit [OPTIONS] <routine_id>
```

| Option | Description |
| --- | --- |
| `--name <text>` | The routine's display name. |
| `--graph <text>` | The routine's graph name. |
| `--scope <text>` | The routine's default scope slug. |
| `--model <text>` | The routine's default model preference. Repeatable and ORDERED — the first entry that resolves at session mint wins. |
| `--effort <text>` | The routine's default effort. |
| `--harnesses <text>` | The routine's default harness preference. Repeatable and ORDERED — the first entry that resolves at session mint wins. |
| `--clear <choice>` | Clear a default back to unset; repeatable. `--help` lists the choices. |
| `--default-urgency <text>` | The urgency a run of the routine takes when nothing above it names one, by id or slug; without one a run takes the tenant's default. |
| `--clear-default-urgency` | Clear the routine's default urgency, so a run takes the tenant's default. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub routine enable`

Re-enable a retired routine NAME (its slug).

```text
winter hub routine enable [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub routine get`

One routine's whole record — slug, name, graph, default scope, model/effort defaults,
and its linked scopes.

```text
winter hub routine get [OPTIONS] <routine_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub routine list`

List every routine, newest first — routine_id, slug, name, graph, default scope.

Excludes a retired routine unless --include-retired.

```text
winter hub routine list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--include-retired` | Include retired routines. |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub routine proposal-counts`

NAME's garden-proposal counts over --since/--until, split into open/passed/
accepted-with-item/accepted-without-item per class, with created as their sum; omit
NAME to see every routine's rows at once.

```text
winter hub routine proposal-counts [OPTIONS] [name]
```

| Option | Description |
| --- | --- |
| `--since <datetime>` (required) | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` (required) | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--origin <choice>` | Narrow to one origin. `--help` lists the choices. |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub routine retire`

Retire routine NAME (its slug) — a reversible brake; in-flight runs are untouched.

```text
winter hub routine retire [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub routine run`

Create a work item from routine NAME (its slug) and a chunk carrying it.

The chunk stays not ready until `blizzard hub chunk promote`. Refused when the routine
is retired or ``--scope`` is not linked to it.

```text
winter hub routine run [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--scope <text>` | Override the routine's default scope slug — must already be linked into the routine's own set. |
| `--mode <choice>` | delta downgrades to full when the routine/scope pair has recorded no baseline. `--help` lists the choices. |
| `--note <text>` | A note appended to the run's charge as a "This run" section. |
| `--urgency <text>` | The urgency the run's chunk takes, by id or slug, over the routine's default for this run alone. |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub routine scope add`

Link SCOPE_SLUG into ROUTINE_ID's scope set; linking a linked scope changes nothing.

Refused when ROUTINE_ID or SCOPE_SLUG is unknown, or SCOPE_SLUG is malformed.

```text
winter hub routine scope add [OPTIONS] <routine_id> <scope_slug>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub routine scope remove`

Unlink SCOPE_SLUG from ROUTINE_ID's scope set; unlinking an unlinked scope changes nothing.

Refused when ROUTINE_ID or SCOPE_SLUG is unknown, SCOPE_SLUG is malformed, or it is
ROUTINE_ID's default scope, which always stays linked.

```text
winter hub routine scope remove [OPTIONS] <routine_id> <scope_slug>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub routine sweeps`

Show when routine NAME last swept each of its scopes, and its measurements over
--since/--until.

```text
winter hub routine sweeps [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--since <datetime>` (required) | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` (required) | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub routine trend`

NAME's finding inflow-against-outflow over --since/--until: per-period created and
per-kind exit counts, the outflow/withdrawn roll-ups, and the introduced-age cut
against --introduced-boundary.

```text
winter hub routine trend [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--since <datetime>` (required) | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` (required) | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--introduced-boundary <datetime>` (required) | The recent/older cut, in local time — a created finding's own introduced instant, not this window's. |
| `--period-days <integer>` | Each period's width, in days (default 7). |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
