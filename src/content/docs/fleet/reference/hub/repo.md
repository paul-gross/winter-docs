---
title: "winter hub repo"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "repo"
---

## `winter hub repo check add`

Add a local check (default: always). Adding an inherited slug overrides it.

```text
winter hub repo check add [OPTIONS] <owner> <slug>
```

| Option | Description |
| --- | --- |
| `--command <text>` (required) | Shell command to run noninteractively. |
| `--policy <choice>` | Workspace checks only allow always. `--help` lists the choices. |
| `--if-match <integer>` | Require this check collection revision (default: read it first). |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub repo check edit`

Change a local definition, preserving any omitted command or policy.

```text
winter hub repo check edit [OPTIONS] <owner> <slug>
```

| Option | Description |
| --- | --- |
| `--command <text>` | Replace the shell command. |
| `--policy <choice>` | Workspace checks only allow always. `--help` lists the choices. |
| `--if-match <integer>` | Require this check collection revision (default: read it first). |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub repo check get`

Show the effective command, policy and source for SLUG.

```text
winter hub repo check get [OPTIONS] <owner> <slug>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub repo check list`

List effective checks. JSON includes revision, local definitions and effective checks.

```text
winter hub repo check list [OPTIONS] <owner>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub repo check remove`

Remove a local check. Removing an override restores inheritance.

```text
winter hub repo check remove [OPTIONS] <owner> <slug>
```

| Option | Description |
| --- | --- |
| `--if-match <integer>` | Require this check collection revision (default: read it first). |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub repo create`

Add repository SLUG at revision 1, named NAME, else its slug, on the forge --forge names, acting with the
credential --credential names.

Refused when no --forge names the forge or no --credential the credential, when SLUG is another repository's
current slug, when the forge, owner and repo are already taken — a retired repository keeps its claim — when the
credential is unknown, retired or of another forge, or when the forge cannot honour --policy. The hub resolves a
chunk's commits against the record on its next deliver.

```text
winter hub repo create [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--name <text>` | The repository's display name; its slug when omitted. |
| `--forge <text>` | The forge the repository is on, by id or slug. |
| `--owner <text>` (required) | The repository's owner on the forge. |
| `--repo <text>` (required) | The repository's name on the forge. |
| `--base-branch <text>` (required) | The branch work lands on. |
| `--credential <text>` | The credential the repository acts with, by id or slug. |
| `--policy <text>` | How the repository's changes land: merge-on-checks (the default for a new repository). |
| `--park-timeout <integer>` | How long a parked change may wait, in hours; only a parked repository takes one. |
| `--no-ci-grace <integer>` | How long a commit whose checks read empty waits before it escalates, in seconds. |
| `--allow-no-ci`, `--no-allow-no-ci` | Allow landing when CI is absent. |
| `--history <choice>` | Required commit history shape; defaults to any. `--help` lists the choices. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub repo edit`

Change only the fields given on REPOSITORY; every other field keeps its value.

A slug the repository leaves keeps naming it until another repository takes it. A change that leaves every field
as it is writes nothing and keeps the revision. Refused when the new slug is another repository's, a field is
given both a value and --clear, or --if-match names a stale revision.

```text
winter hub repo edit [OPTIONS] <repository>
```

| Option | Description |
| --- | --- |
| `--slug <text>` | The new slug; the one it leaves keeps naming the repository. |
| `--name <text>` | The new display name. |
| `--forge <text>` | The forge to move the repository to, by id or slug. |
| `--owner <text>` | The new owner. |
| `--repo <text>` | The new repository name on the forge. |
| `--base-branch <text>` | The new base branch. |
| `--credential <text>` | The credential to act with, by id or slug. |
| `--policy <text>` | How the repository's changes land: merge-on-checks (the default for a new repository). |
| `--park-timeout <integer>` | How long a parked change may wait, in hours; only a parked repository takes one. |
| `--no-ci-grace <integer>` | How long a commit whose checks read empty waits before it escalates, in seconds. |
| `--allow-no-ci`, `--no-allow-no-ci` | Allow landing when CI is absent. |
| `--history <choice>` | Required commit history shape; defaults to any. `--help` lists the choices. |
| `--clear <choice>` | Clear a field; repeatable. Clearing park-timeout or no-ci-grace sets it back to its default. `--help` lists the choices. |
| `--if-match <integer>` | Refuse the change unless the repository is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub repo enable`

Re-enable a retired REPOSITORY. Refused while its credential's secret is retired.

```text
winter hub repo enable [OPTIONS] <repository>
```

| Option | Description |
| --- | --- |
| `--if-match <integer>` | Refuse the change unless the repository is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub repo get`

Show REPOSITORY — named by its id, its slug, or a slug it has left — with its fields, revision, and who created
it and when.

```text
winter hub repo get [OPTIONS] <repository>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub repo list`

List every repository — slug, name, id, revision, state, owner/repo, base branch.

```text
winter hub repo list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--include-retired` | Also list retired repositories. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub repo retire`

Retire REPOSITORY: it leaves the default list and keeps its coordinate, so no other repository takes it.

```text
winter hub repo retire [OPTIONS] <repository>
```

| Option | Description |
| --- | --- |
| `--if-match <integer>` | Refuse the change unless the repository is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
