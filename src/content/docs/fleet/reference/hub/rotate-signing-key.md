---
title: "winter hub rotate-signing-key"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "rotate-signing-key"
---

## `winter hub rotate-signing-key`

Rotate the hub's signing key: a new key signs from now on, tokens already issued
still verify, and the hub needs no restart. Refused under ``auth.mode = "none"``, which
has no key. Needs the ``user:manage`` permission, and under ``auth.mode = "oauth"`` a
hub session (``blizzard hub login``).

```text
winter hub rotate-signing-key [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
