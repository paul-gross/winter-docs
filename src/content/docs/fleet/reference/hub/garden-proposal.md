---
title: "winter hub garden-proposal"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "garden-proposal"
---

## `winter hub garden-proposal accept`

Accept PROPOSAL_ID.

Mints a linked hub work item from the proposal's body or --body-file, wrapped in the "Related findings"
template when it cites findings. --no-work-item records the decline, refused beside --body-file or --urgency.

```text
winter hub garden-proposal accept [OPTIONS] <proposal_id>
```

| Option | Description |
| --- | --- |
| `--reason <text>` | Why the proposal is accepted. |
| `--body-file <text>` | Replace the proposal's own body, from a path or '-' for stdin, as the minted item's body (default: the proposal's own body). |
| `--no-work-item` | Decline to mint a linked work item. |
| `--urgency <text>` | The urgency the minted item's chunk takes, by id or slug (default: the tenant's default urgency). |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub garden-proposal attach`

Link FINDING_IDS to PROPOSAL_ID. Works on either origin;
refused once the proposal is passed or accepted.

```text
winter hub garden-proposal attach [OPTIONS] <proposal_id> <finding_ids>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub garden-proposal create`

Author a fresh operator garden proposal, naming zero or more findings.

--body-file may be '-' to read the body from stdin. Carries no scope: a linked
finding keeps its own.

```text
winter hub garden-proposal create [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--title <text>` (required) | The proposal's title. |
| `--class <text>` (required) | The deployment's own taxonomy class. |
| `--body-file <text>` (required) | Path to the proposal's body, or '-' for stdin. |
| `--routine <text>` | An existing routine to name (optional). |
| `--finding <text>` | A finding id to link (repeatable). |
| `--project <text>` | The project the record belongs to, by id or slug. Needed only when the tenant holds several projects; with one, the record goes to it. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub garden-proposal detach`

Unlink FINDING_IDS from PROPOSAL_ID. Works on either origin;
refused once the proposal is passed or accepted.

```text
winter hub garden-proposal detach [OPTIONS] <proposal_id> <finding_ids>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub garden-proposal edit`

Edit PROPOSAL_ID in place — only the given fields change. Works on either origin;
refused once the proposal is passed or accepted.

```text
winter hub garden-proposal edit [OPTIONS] <proposal_id>
```

| Option | Description |
| --- | --- |
| `--title <text>` | Replace the title. |
| `--class <text>` | Replace the class. |
| `--body-file <text>` | Replace the body from a path, or '-' for stdin. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub garden-proposal get`

One garden proposal's whole record.

```text
winter hub garden-proposal get [OPTIONS] <proposal_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub garden-proposal list`

List every garden proposal, newest first.

```text
winter hub garden-proposal list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--origin <choice>` | Narrow to one origin. `--help` lists the choices. |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub garden-proposal pass`

Pass PROPOSAL_ID, recording REASON.

Passing is not a dismissal — it is the note that stops a later run raising the same
response as though it were new.

```text
winter hub garden-proposal pass [OPTIONS] <proposal_id>
```

| Option | Description |
| --- | --- |
| `--reason <text>` (required) | Why the proposal is passed. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
