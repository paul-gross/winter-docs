---
title: "winter hub urgency"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "urgency"
---

## `winter hub urgency create`

Create the urgency SLUG, at the least urgent end unless --after or --first places it.

SLUG is the urgency's immutable handle; a slug a retired urgency holds is taken.

```text
winter hub urgency create [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--name <text>` | The urgency's display name; defaults to the slug. |
| `--color <text>` | A palette color or #rrggbb; defaults to the palette color least used. |
| `--emoji <text>` | The urgency's mark: one emoji. |
| `--icon <file>` | The urgency's mark: a small .png or .webp file. |
| `--after <text>` | Place it just after this urgency. |
| `--first` | Place it first, the most urgent. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub urgency edit`

Change SLUG's stated fields in place; its slug never changes. Editing to what it already holds writes nothing.

```text
winter hub urgency edit [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--name <text>` | The urgency's display name. |
| `--color <text>` | A palette color or #rrggbb. |
| `--emoji <text>` | Mark it with one emoji, replacing any icon. |
| `--icon <file>` | Mark it with a .png or .webp file, replacing any emoji. |
| `--clear-mark` | Clear its emoji or icon. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub urgency enable`

Bring a retired SLUG back at its standing place in the order; no chunk moves back to it.

```text
winter hub urgency enable [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub urgency get`

Show SLUG's fields, its place in the order, and how many open chunks carry it.

```text
winter hub urgency get [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub urgency list`

List the urgencies in order, most urgent first, the default marked, each with its open-chunk count.

```text
winter hub urgency list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--include-retired` | Include retired urgencies. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub urgency order`

Set the whole live order, most urgent first: URGENCIES names every live urgency once. Setting the order that
already stands writes nothing.

```text
winter hub urgency order [OPTIONS] <urgencies>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub urgency position`

Move the live urgency SLUG just after another (--after) or to the front (--first).

```text
winter hub urgency position [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--after <text>` | Move it just after this urgency. |
| `--first` | Move it first, the most urgent. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub urgency retire`

Retire SLUG, moving the open chunks it carries to --move-to; finished chunks keep it.

Refused for the tenant's default. Without --move-to, on an urgency open chunks carry, prints how many and the
command to run. Moving open chunks needs chunk:control beside config:edit.

```text
winter hub urgency retire [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--move-to <text>` | The live urgency SLUG's open chunks move to. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
