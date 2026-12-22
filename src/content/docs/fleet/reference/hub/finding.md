---
title: "winter hub finding"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "finding"
---

## `winter hub finding confirm-gone`

Confirm by hand that FINDING_IDS no longer reproduce.

```text
winter hub finding confirm-gone [OPTIONS] <finding_ids>
```

| Option | Description |
| --- | --- |
| `--note <text>` (required) | How it was confirmed the finding no longer reproduces. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub finding get`

One finding's whole record.

```text
winter hub finding get [OPTIONS] <finding_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub finding list`

List findings — live only, unless --include-gone, which also surfaces every
exited finding, not just a merely `gone` one. --scope and --routine each narrow the
list; with neither, it lists every finding.

```text
winter hub finding list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--routine <text>` | Narrow to this routine's findings. |
| `--scope <text>` | Narrow to this scope. |
| `--source <choice>` | Narrow to routine- or review-sourced findings; absent reads both. `--help` lists the choices. |
| `--include-gone` | Also show every exited finding, not just a live one. |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub finding not-a-finding`

Withdraw FINDING_IDS as not findings.

```text
winter hub finding not-a-finding [OPTIONS] <finding_ids>
```

| Option | Description |
| --- | --- |
| `--note <text>` (required) | Why FINDING_IDS are not findings. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub finding reopen`

Reopen FINDING_IDS, undoing whichever exit or gone fact was newest.

```text
winter hub finding reopen [OPTIONS] <finding_ids>
```

| Option | Description |
| --- | --- |
| `--note <text>` (required) | Why FINDING_IDS are reopened. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub finding resolve`

Resolve FINDING_IDS: the work that answers them has landed.

```text
winter hub finding resolve [OPTIONS] <finding_ids>
```

| Option | Description |
| --- | --- |
| `--note <text>` (required) | Why the finding is resolved — the work that answered it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub finding supersede`

Withdraw FINDING_IDS as superseded by --by.

```text
winter hub finding supersede [OPTIONS] <finding_ids>
```

| Option | Description |
| --- | --- |
| `--by <text>` (required) | The absorbing finding's id. |
| `--note <text>` (required) | How FINDING_IDS fold into --by. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub finding wont-fix`

Withdraw FINDING_IDS as won't-fix — the ground hasn't moved, they don't merit standing.

```text
winter hub finding wont-fix [OPTIONS] <finding_ids>
```

| Option | Description |
| --- | --- |
| `--note <text>` (required) | Why FINDING_IDS won't be fixed. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
