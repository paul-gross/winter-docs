---
title: "winter hub config"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "config"
---

## `winter hub config apply`

Apply the declarative document FILE (.yaml, .yml, .json or .toml) in one transaction.

Creates, edits or enables declared records; omitted records stay unchanged. A refusal writes nothing.
--dry-run prints the outcome without writing.
See the config documents guide, https://github.com/paul-gross/blizzard/blob/master/docs/deployment/config-documents.md.

```text
winter hub config apply [OPTIONS] <file>
```

| Option | Description |
| --- | --- |
| `--dry-run` | Show what would change and write nothing. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub config changes`

List configuration changes newest first — who changed which record, through which door, and what.

Shows the newest page unless --all. A secret's value never appears.

```text
winter hub config changes [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--kind <choice>` | Only changes to this kind of record. `--help` lists the choices. |
| `--key <text>` | Only changes to the record with this name; a project, repository or work source, by its id or slug; an urgency by its id. |
| `--all` | Print every change rather than the newest page. |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub config export`

Print every active work source, repository and secret name as a document that applies back unchanged.

Retired records are left out, since applying one would enable it. The hub exports version 3 only, which declares
credentials and names the one each work source and repository acts with, and refuses versions 1 and 2.

```text
winter hub config export [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--version <choice>` | Configuration document version to print. `--help` lists the choices. |
| `--format <choice>` | The document format to print. `--help` lists the choices. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
