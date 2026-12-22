---
title: "winter hub project"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "project"
---

## `winter hub project base`

Set the branch PROJECT's chunks start from and land into in REPOSITORY (--branch), or clear it so the link
inherits the repository's base branch again (--inherit). Whether the branch exists is not checked. Setting the
branch the link already has writes nothing. Refused for a repository PROJECT does not link, or a name that is no
git branch name.

```text
winter hub project base [OPTIONS] <project> <repository>
```

| Option | Description |
| --- | --- |
| `--branch <text>` | The link's own integration branch. |
| `--inherit` | Clear the link's branch; it inherits the repository's. |
| `--if-match <integer>` | Refuse the change unless it is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub project check add`

Add a local check (default: always). Adding an inherited slug overrides it.

```text
winter hub project check add [OPTIONS] <owner> <slug>
```

| Option | Description |
| --- | --- |
| `--repo <text>`, `--repository <text>` | Target this project's repository link. |
| `--command <text>` (required) | Shell command to run noninteractively. |
| `--policy <choice>` | Workspace checks only allow always. `--help` lists the choices. |
| `--if-match <integer>` | Require this check collection revision (default: read it first). |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub project check edit`

Change a local definition, preserving any omitted command or policy.

```text
winter hub project check edit [OPTIONS] <owner> <slug>
```

| Option | Description |
| --- | --- |
| `--repo <text>`, `--repository <text>` | Target this project's repository link. |
| `--command <text>` | Replace the shell command. |
| `--policy <choice>` | Workspace checks only allow always. `--help` lists the choices. |
| `--if-match <integer>` | Require this check collection revision (default: read it first). |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub project check get`

Show the effective command, policy and source for SLUG.

```text
winter hub project check get [OPTIONS] <owner> <slug>
```

| Option | Description |
| --- | --- |
| `--repo <text>`, `--repository <text>` | Target this project's repository link. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub project check list`

List effective checks. JSON includes revision, local definitions and effective checks.

```text
winter hub project check list [OPTIONS] <owner>
```

| Option | Description |
| --- | --- |
| `--repo <text>`, `--repository <text>` | Target this project's repository link. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub project check remove`

Remove a local check. Removing an override restores inheritance.

```text
winter hub project check remove [OPTIONS] <owner> <slug>
```

| Option | Description |
| --- | --- |
| `--repo <text>`, `--repository <text>` | Target this project's repository link. |
| `--if-match <integer>` | Require this check collection revision (default: read it first). |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub project create`

Create project SLUG at revision 1, named NAME, else its slug. It draws work only from the built-in hub
source until a work source or repository is linked to it. Refused when SLUG is another project's current slug.

```text
winter hub project create [OPTIONS] <slug>
```

| Option | Description |
| --- | --- |
| `--name <text>` | The project's display name; its slug when omitted. |
| `--description <text>` | What the project is for. |
| `--color <text>` | The project's color on the board, by palette name or '#rrggbb' hex (quote the hex in a shell); the hub picks the least-used palette color when omitted. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub project edit`

Change only the fields given on PROJECT; every other field keeps its value. A slug the project leaves keeps
naming it until another project takes it. A change that leaves every field as it is writes nothing and keeps the
revision. Refused when the new slug is another project's, or --if-match names a stale revision.

```text
winter hub project edit [OPTIONS] <project>
```

| Option | Description |
| --- | --- |
| `--slug <text>` | The new slug; the one it leaves keeps naming the project. |
| `--name <text>` | The new display name. |
| `--description <text>` | The new description. |
| `--color <text>` | The project's color on the board, by palette name or '#rrggbb' hex (quote the hex in a shell); the hub picks the least-used palette color when omitted. |
| `--if-match <integer>` | Refuse the change unless it is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub project get`

Show PROJECT — named by its id, its slug, or a slug it has left — with the work sources linked to it and the
repositories linked to it, in landing order, each with its position or "unranked" and its base branch, inherited
from the repository or the link's own.

```text
winter hub project get [OPTIONS] <project>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub project link`

Link PROJECT to one work source (--source) or one repository (--repository): work ingested from that source
can belong to PROJECT, and PROJECT's work can land in that repository. A retired record can be linked; a link
already standing, and the built-in hub source, change nothing; a link unlinked earlier is linked again.

```text
winter hub project link [OPTIONS] <project>
```

| Option | Description |
| --- | --- |
| `--source <text>` | A work source, by id or slug. |
| `--repository <text>` | A repository, by name. |
| `--if-match <integer>` | Refuse the change unless it is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub project list`

List the tenant's projects — slug, name, color, id, revision.

```text
winter hub project list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub project order`

Set PROJECT's whole landing order: REPOSITORIES, each by id or slug, land first to last, and every other
repository PROJECT links becomes unranked, landing after them by slug. Setting the order PROJECT already has
writes nothing. Refused for a repository PROJECT does not link.

```text
winter hub project order [OPTIONS] <project> <repositories>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub project position`

Move REPOSITORY in PROJECT's landing order: just after a ranked repository (--after), to the front (--first),
or out of the ranking (--unranked). Refused for a repository PROJECT does not link.

```text
winter hub project position [OPTIONS] <project> <repository>
```

| Option | Description |
| --- | --- |
| `--after <text>` | Land just after this ranked repository. |
| `--first` | Land before every other repository. |
| `--unranked` | Rank it no longer; it lands by slug. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub project unlink`

Unlink PROJECT from one work source (--source) or one repository (--repository): new work from that source
no longer goes to PROJECT, and PROJECT's work no longer lands in that repository. Unlinking an unlinked link
changes nothing; link it again to restore it. Refused for the built-in hub source, which every project draws
from.

```text
winter hub project unlink [OPTIONS] <project>
```

| Option | Description |
| --- | --- |
| `--source <text>` | A work source, by id or slug. |
| `--repository <text>` | A repository, by name. |
| `--if-match <integer>` | Refuse the change unless it is still at this revision. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
