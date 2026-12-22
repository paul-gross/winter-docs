---
title: "winter hub source"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "source"
---

## `winter hub source create`

Add work source SLUG at revision 1, named NAME, else its slug, on the forge --forge names, acting with the
credential --credential names.

Refused when no --forge names the forge or no --credential the credential, when SLUG is another source's current
slug or ``hub`` (the built-in source's), when the provider and locator are already taken — a retired source keeps
its claim — or when the credential is unknown, retired or of another forge. The hub reads the record on its next
use of the source.

```text
winter hub source create [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--name <text>` | The source's display name; its slug when omitted. |
| `--provider <text>` (required) | The provider the source reads items from, e.g. github. |
| `--locator <text>` (required) | Where the items live; for github, owner/name. |
| `--credential <text>` | The credential the source acts with, by id or slug. |
| `--forge <text>` | The forge the source reads from, by id or slug. |
| `--annotate`, `--no-annotate` | Whether the hub annotates items on the forge. |
| `--held-for <integer>` | How long a read work item is reused before the source is asked again, in seconds; 0 holds nothing. |
| `--timeout <number>` | How long one request to the source may take, in seconds. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub source edit`

Change only the fields given on SOURCE; every other field keeps its value.

A slug the source leaves keeps naming it until another source takes it. A change that leaves every field as it is
writes nothing and keeps the revision. Refused when the new slug is another source's or ``hub``, when --if-match
names a stale revision, and for the built-in hub source.

```text
winter hub source edit [OPTIONS] <source>
```

| Option | Description |
| --- | --- |
| `--slug <text>` | The new slug; the one it leaves keeps naming the source. |
| `--name <text>` | The new display name. |
| `--provider <text>` | The new provider. |
| `--locator <text>` | The new locator. |
| `--credential <text>` | The credential to act with, by id or slug. |
| `--forge <text>` | The forge to move the source to, by id or slug. |
| `--annotate`, `--no-annotate` | Turn forge annotation on or off. |
| `--held-for <integer>` | How long a read work item is reused before the source is asked again, in seconds; 0 holds nothing. |
| `--timeout <number>` | How long one request to the source may take, in seconds. |
| `--clear <choice>` | Clear a field; repeatable. Clearing held-for or timeout sets it back to its default. `--help` lists the choices. |
| `--if-match <integer>` | Refuse the change unless the source is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub source enable`

Re-enable a retired SOURCE. Refused while its credential's secret is retired.

```text
winter hub source enable [OPTIONS] <source>
```

| Option | Description |
| --- | --- |
| `--if-match <integer>` | Refuse the change unless the source is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub source get`

Show SOURCE — named by its id, its slug, or a slug it has left — with its fields, revision, and who created it
and when.

```text
winter hub source get [OPTIONS] <source>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub source list`

List the built-in hub source and every work source — slug, name, id, revision, state, provider, locator.

```text
winter hub source list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--include-retired` | Also list retired sources. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub source retire`

Retire SOURCE: it leaves the default list and keeps its provider and locator, so no other source takes them.

```text
winter hub source retire [OPTIONS] <source>
```

| Option | Description |
| --- | --- |
| `--if-match <integer>` | Refuse the change unless the source is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
