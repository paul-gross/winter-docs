---
title: "winter hub credential"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "credential"
---

## `winter hub credential check`

Check CREDENTIAL read-only against the repositories and work sources it acts for — those given by --repo and
--source, else every enabled one naming it — reporting each operation proven, granted, unproven, refused or
unsupported. Nothing is written to the forge or stored.

Exits 1 when any operation is refused or unsupported, or when the check reached none of its uses, else 0. Refused
when a --repo or --source does not act with CREDENTIAL, or when its secret is missing or retired.

```text
winter hub credential check [OPTIONS] <credential>
```

| Option | Description |
| --- | --- |
| `--repo <text>` | Check only this repository, by id or slug; repeatable. |
| `--source <text>` | Check only this work source, by id or slug; repeatable. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub credential create`

Add credential SLUG at revision 1 on the forge --forge names.

Refused when SLUG is another credential's, when another credential on the forge already acts as the same
authority, or when the secret is missing or retired.

```text
winter hub credential create [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--name <text>` | The credential's display name; its slug when omitted. |
| `--forge <text>` (required) | The forge the credential acts on, by id or slug. |
| `--binding <text>` (required) | How the credential authenticates: one of github.token, github.app-installation. |
| `--secret <text>` (required) | The stored secret the credential reads. |
| `--variant <choice>` | Which kind of GitHub token the secret holds; it names how a refused check read is reported. `--help` lists the choices. |
| `--app-id <integer>` | The GitHub App's id, for a github.app-installation credential. |
| `--installation-id <integer>` | The GitHub App installation's id, for a github.app-installation credential. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub credential edit`

Change only the fields given on CREDENTIAL; a no-op keeps its revision. Any setting given replaces all its
settings, so give every setting its binding requires.

Refused when the new slug is another credential's, when --if-match names a stale revision, or when the change
would take away a capability an enabled repository acting with it needs.

```text
winter hub credential edit [OPTIONS] <credential>
```

| Option | Description |
| --- | --- |
| `--slug <text>` | The new slug; the one it leaves keeps naming the credential. |
| `--name <text>` | The new display name. |
| `--secret <text>` | The new secret; every record naming the credential follows it. |
| `--variant <choice>` | Which kind of GitHub token the secret holds; it names how a refused check read is reported. `--help` lists the choices. |
| `--app-id <integer>` | The GitHub App's id, for a github.app-installation credential. |
| `--installation-id <integer>` | The GitHub App installation's id, for a github.app-installation credential. |
| `--if-match <integer>` | Refuse the change unless the credential is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub credential enable`

Re-enable a retired CREDENTIAL. Refused while its secret is retired.

```text
winter hub credential enable [OPTIONS] <credential>
```

| Option | Description |
| --- | --- |
| `--if-match <integer>` | Refuse the change unless the credential is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub credential get`

Show CREDENTIAL — named by its id, its slug, or a slug it has left — with its fields and every repository and
work source naming it.

```text
winter hub credential get [OPTIONS] <credential>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub credential list`

List credentials by slug with their id, revision, state, forge, binding and authority.

```text
winter hub credential list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--include-retired` | Also list retired credentials. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub credential retire`

Retire CREDENTIAL, refusing while an enabled record names it.

```text
winter hub credential retire [OPTIONS] <credential>
```

| Option | Description |
| --- | --- |
| `--if-match <integer>` | Refuse the change unless the credential is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
