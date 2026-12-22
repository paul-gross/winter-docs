---
title: "winter hub status"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "status"
---

## `winter hub status`

The fleet view: every chunk with its derived status, the runners, and open questions.

```text
winter hub status [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--project <text>` | Show only this project's chunks, their open questions and its spend, by id or slug; the runners are the whole fleet. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
