---
title: "winter hub question"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "question"
---

## `winter hub question answer`

Answer an open question; the waiting chunk's runner then resumes its session.

Only the first answer counts: a later one is refused and told who already answered.
Refused too when the question's chunk has ended.

```text
winter hub question answer [OPTIONS] <question_id> <answer_text>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub question list`

Every open (unanswered) question across the fleet, or only one project's.

```text
winter hub question list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
