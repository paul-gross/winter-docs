---
title: "winter hub chunk"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/hub.json"
sidebar:
  label: "chunk"
---

## `winter hub chunk delete`

Delete CHUNK, withdrawing every open hub item it holds.

Irreversible, so confirms first unless ``--yes``. Refused when CHUNK is claimed, done or
stopped, or a prerequisite of another chunk, which the refusal names.

```text
winter hub chunk delete [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--yes` | Skip the confirmation prompt. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk demote`

Demote a ready CHUNK back to not-ready, keeping its id, history, edges, pin, and defaults.

Demoting a chunk that is not ready changes nothing. Refused when CHUNK is claimed,
delivering, waiting on a human, or ended, or ``--after`` names a chunk outside the
backlog or CHUNK itself. Detach a claimed chunk first.

```text
winter hub chunk demote [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--after <text>` | Land right after this backlog chunk; default is the backlog tail. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk depend`

Declare that CHUNK_ID depends on PREREQUISITE_CHUNK_ID.

CHUNK_ID waits until PREREQUISITE_CHUNK_ID is done. Declaring an existing
dependency changes nothing. Refused when CHUNK_ID can no longer be edited, the dependency
would close a cycle, or the prerequisite is ephemeral.

```text
winter hub chunk depend [OPTIONS] <chunk_id> <prerequisite_chunk_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk detach`

Forcibly release CHUNK from its runner.

The runner's claim is removed and the chunk stays at its current node; its status re-derives
from its remaining facts, ready only when nothing else holds it. Refused when nothing holds the
chunk — a stopped or done chunk is held by nothing.

```text
winter hub chunk detach [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk done`

Mark CHUNK done from any status, including ``stopped``.

Its runner is released, it leaves the delivery lines it waits in, and its work items
become eligible for closure. Completing a done chunk changes nothing.

```text
winter hub chunk done [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk get`

Show one chunk: status, current node, holding runner, pointers, dependencies, and cost.

```text
winter hub chunk get [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk group`

Merge MERGE_IDS into CHUNK_ID, which keeps its own status and gains their work items
and dependencies.

Refused when any named chunk is claimed or finished, belongs to another project than
CHUNK_ID, or the merged dependencies would close a cycle.

```text
winter hub chunk group [OPTIONS] <chunk_id> <merge_ids>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk ingest`

Ingest work items by token, minting a chunk.

Each POINTER is ``source:ref``, ``source#ref``, or a work item URL; a batch mints one chunk. Refused for an
unclaimed token, an unlinked source, a pointer another chunk holds, or an --urgency naming no live urgency.

```text
winter hub chunk ingest [OPTIONS] <pointers>
```

| Option | Description |
| --- | --- |
| `--project <text>` | The project to mint the chunk in, by id or slug. Without it, the project the pointers' work sources are linked to; needed when they name none or disagree. |
| `--urgency <text>` | The urgency the minted chunk takes, by id or slug (default: the tenant's default urgency). |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk list`

List chunks with each one's status.

```text
winter hub chunk list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--project <text>` | Show only this project's records, by id or slug. Without it, every project of the tenant is shown. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk migrate`

Set, overwrite, or clear CHUNK's standing migration intent.

``--node`` present selects ``forced``, absent selects ``auto``; ``--cancel`` clears
a standing intent and conflicts with ``--to-graph``/``--node``. The intent is consulted
at the chunk's next transition.

```text
winter hub chunk migrate [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--to-graph <text>` | Migration target — a graph id or name. Required unless --cancel. |
| `--node <text>` | Force landing on this node name on the target graph (forced mode). Omit for auto (name-matched). |
| `--cancel` | Clear the chunk's standing migration intent. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk pause`

Pause CHUNK — hold it where it stands until resumed.

A runner holding the chunk parks its worker after a brief grace period, keeping the claim; an
unclaimed chunk is held out of the queue. Refused when the chunk is done, stopped, or
delivering.

```text
winter hub chunk pause [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk promote`

Promote a not-ready CHUNK to ready so a runner may claim it.

Promoting an already-ready chunk changes nothing. Refused when CHUNK is done or
stopped, or ``--after`` names a chunk outside the ready queue or CHUNK itself.

```text
winter hub chunk promote [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--after <text>` | Land right after this ready chunk; default is the queue tail. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk release-dependency`

Release CHUNK_ID's standing dependency on PREREQUISITE_CHUNK_ID.

Refused when CHUNK_ID has no such dependency.

```text
winter hub chunk release-dependency [OPTIONS] <chunk_id> <prerequisite_chunk_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk requeue`

Close CHUNK's open escalation and requeue it at its current node.

CHUNK returns to the queue. At a graph-declared human gate it waits on a decision instead, opening a new one
unless the visit has one still unused. A decision resolved to escalate is used up; one resolved to another
choice and not yet carried out sends CHUNK to the queue. Refused when CHUNK has no open escalation.

```text
winter hub chunk requeue [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--note <text>` | A note binding every later session on the chunk, as an answer does. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk restart`

Force CHUNK onto a node now, on a freshly minted session.

The move has happened when the command returns: the running worker is stopped and the chunk
re-enters at the node, where ``migrate`` only takes effect at the next transition. Refused when
CHUNK is done or stopped, the node is not on the graph, or ``--to-graph`` names CHUNK's own
graph or a retired one.

```text
winter hub chunk restart [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--to-graph <text>` | Move CHUNK onto this graph as part of the same move — a graph id, or a name resolved to the newest enabled mint of it. Omit to restart CHUNK where it stands; naming its own pin is refused. |
| `--node <text>` | Node name to force CHUNK onto, on --to-graph's graph when one is given and CHUNK's own otherwise. Omit for its current node's name, or that graph's entry node if CHUNK has never moved. |
| `--note <text>` | A note binding every later session on the chunk, as an answer does. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk resume`

Resume a paused CHUNK — clear the pause.

A held chunk continues from its current node; an unclaimed one rejoins the queue.
Resuming an unpaused chunk changes nothing; refused only when the chunk is unknown.

```text
winter hub chunk resume [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk set`

Repin CHUNK's graph, defaults, environment demand, and/or urgency in one call.

The fields apply together or not at all. Defaults and environment demand are refused once CHUNK is claimed,
``--graph`` once it is claimed or off its first node, ``--urgency`` once it is done or stopped or naming no live
urgency.

```text
winter hub chunk set [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--graph <text>` | Repin CHUNK's workflow graph to this graph id. Legal only while CHUNK has never moved. |
| `--default-model <text>` | Repin CHUNK's default model preference. Repeatable and ORDERED — the first entry that resolves at session mint wins. An entry is a `blizzard:` tier alias (frontier/advanced/basic) or a harness-native model name. |
| `--default-effort <text>` | Repin CHUNK's default effort. |
| `--environments-wanted <integer>` | Set CHUNK's environment demand. |
| `--default-harnesses <text>` | Repin CHUNK's default harness preference. Repeatable and ORDERED — the first entry that resolves at session mint wins. |
| `--urgency <text>` | Set CHUNK's urgency, by id or slug. Leaves its place in its list where it was. |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk stop`

Terminally abandon CHUNK — the operator's last-resort verb.

CHUNK becomes ``stopped`` and is never offered to a runner again; its runner is
released and any open escalation closed. Refused when CHUNK is already done or
stopped. There is no ``un-stop``.

```text
winter hub chunk stop [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk transcript get`

Show SEGMENT_ID of CHUNK_ID, turn by turn: each turn's time and kind, a tool turn's name, input and output,
a subagent's turns indented under the call that spawned it.

Under --json, the segment as the hub stores it.

```text
winter hub chunk transcript get [OPTIONS] <chunk_id> <segment_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk transcript list`

List CHUNK_ID's transcript segments — id, node, epoch, turn range, whether it is closed or cut short, and size.

A chunk no worker has run lists none. Pass a segment id to `transcript get` to read it.

```text
winter hub chunk transcript list [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |

## `winter hub chunk work-items`

Show CHUNK's work items as their sources report them, one entry per pointer.

An item its source fails to fetch shows that error in its own entry; the rest still list.

```text
winter hub chunk work-items [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the raw response body as JSON. |
| `--tenant <text>` | The tenant to act in, by id (default $WH_TENANT); needed only when you belong to several. |
| `--hub-url <text>` | Hub API base URL (default $WH_URL or http://127.0.0.1:8421). |
