---
title: "winter hub login"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "login"
---

## `winter hub login`

Log into the hub — opens the browser to authorize and stores the
resulting session token locally. ``--paste`` uses the paste-code fallback for a
shell with no reachable loopback listener; ``--no-browser`` still runs the loopback
flow, printing the URL.

```text
winter hub login [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
| `--paste` | Use the paste-code flow (no local loopback listener) instead of opening a browser. |
| `--no-browser` | Print the login URL instead of opening it. |
