---
title: "winter hub scope"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "scope"
---

## `winter hub scope create`

Mint SLUG, or no-op onto the existing scope of the same slug.

A re-create never overwrites a stored description — ``scope edit`` is the verb that
changes it.

```text
winter hub scope create [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--description <text>` | The scope's description. |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub scope edit`

Change SLUG's stored description in place; never touches its slug.

```text
winter hub scope edit [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--description <text>` (required) | The scope's new description. |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub scope enable`

Re-enable a retired SLUG.

```text
winter hub scope enable [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub scope get`

Show SLUG's record — state, description, revision, and when it was created.

```text
winter hub scope get [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub scope list`

List every scope, newest first — slug, retired, description.

```text
winter hub scope list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub scope retire`

Retire SLUG — a reversible brake; in-flight users of it are untouched.

```text
winter hub scope retire [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
