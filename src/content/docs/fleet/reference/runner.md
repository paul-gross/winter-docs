---
title: "winter runner commands"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/runner.json"
sidebar:
  label: "winter runner"
---

## `winter runner add`

Add runner NAME to this registered host at its hub and in its store, running or stopped; neither `.env` nor the
host file is written.

Refused, with nothing added, with no host token, a NAME another runner holds, a --workspace with no active record,
or a host key that cannot seal.

```text
winter runner add [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |
| `--project <text>` (required) | A project the runner serves, by id or slug; repeat for several. |
| `--workspace <text>` | The host's workspace each --project runs in: once for all of them, or once per --project in order. Default: the host's only workspace. |
| `--agents <integer>` | How many agents the runner runs at once, shared by every --project: once for the count, or once per --project to sum them into it. Default: 1. |

## `winter runner analytics counts agent-types`

Worker: occurrence counts by agent type over the window, as JSON.

```text
winter runner analytics counts agent-types [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--since <datetime>` (required) | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |

## `winter runner analytics counts files`

Worker: file-read occurrence counts over the window, as JSON.

```text
winter runner analytics counts files [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--since <datetime>` (required) | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--limit <integer>` | Return only the N paths with the highest counts. |

## `winter runner analytics counts nodes`

Worker: occurrence counts by node over the window, as JSON.

```text
winter runner analytics counts nodes [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--since <datetime>` (required) | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--by-name` | Fold each node's or graph's per-mint rows into one row per name; a node's key is &lt;graph>/&lt;node>. |

## `winter runner analytics counts skills`

Worker: skill-invocation occurrence counts over the window, as JSON.

```text
winter runner analytics counts skills [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--since <datetime>` (required) | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |

## `winter runner analytics spend graphs`

Worker: usage/cost rollups by graph over the window, as JSON.

```text
winter runner analytics spend graphs [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--since <datetime>` (required) | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--by-name` | Fold each node's or graph's per-mint rows into one row per name; a node's key is &lt;graph>/&lt;node>. |

## `winter runner analytics spend nodes`

Worker: usage/cost rollups by node over the window, as JSON.

```text
winter runner analytics spend nodes [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--since <datetime>` (required) | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--by-name` | Fold each node's or graph's per-mint rows into one row per name; a node's key is &lt;graph>/&lt;node>. |

## `winter runner artifact commit`

Worker: durably declare a git-commit artifact for REPO. Carries the ``git_commit``
kind only — an asset is declared through ``artifact create``. Node scope only. Echoes a
confirmation naming REPO, BRANCH, and the sha on success.

```text
winter runner artifact commit [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--env <text>` | The leased environment the repo worktree lives in. Inferred while a chunk holds exactly one environment; required once it holds several. |
| `--repo <text>` (required) | The repo's name in the environment's repo manifest (not an `owner/name` slug or URL). A name the manifest does not list is refused, naming the repos that are. |
| `--branch <text>` (required) | The branch the commit was pushed to. |
| `--commit <text>` (required) | The FULL commit sha (`git rev-parse HEAD`); an abbreviated sha fails verification against the pushed commit. |
| `--scope <choice>` | Always `node` — `graph` and `system` are read-only and refused. `--help` lists the choices. |

## `winter runner artifact create`

Worker: durably submit an asset artifact for a ``produces:`` NAME (content on stdin), node
scope only. A submission \*stages\* the content, published into the envelope only on completion
— read it back with ``artifact staged``. Empty stdin is refused locally. Content the hub's
check refuses — it fails the format the chunk's graph's delivery applies to NAME — is refused
with the delivery-time message and nothing stored. When the hub gives no usable verdict the
content is stored unchecked. A recorded submission is a durable local save, never acceptance:
delivery still judges it. Any refusal exits non-zero rather than silently losing the
submission.

```text
winter runner artifact create [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--name <text>` (required) | The `produces:` name this content is submitted for. |
| `--scope <choice>` | Always `node` — `graph` and `system` are read-only and refused. `--help` lists the choices. |

## `winter runner artifact get`

Worker: read one published artifact by NAME, passed literally, slashes included, from node,
graph, or system scope. Refused when NAME is unknown or resolves in more than one scope (naming
them), or when this node-step has only staged it (pointing at ``artifact staged``).
``--content`` prints raw asset text, refused for a git-commit artifact, which carries none.

```text
winter runner artifact get [OPTIONS] [name_arg]
```

| Option | Description |
| --- | --- |
| `--name <text>` | The artifact's NAME, as an alternative to passing it positionally. |
| `--node <text>` | The producing node's name, to read that one node's series of a NAME several nodes emit (a bare read returns the newest). Neither a graph declaration nor a system artifact has a producing node, so this narrows to node scope on its own — pairing it with `--scope graph`/`--scope system` is a contradiction and is refused. |
| `--epoch <integer>` | Read the entry of a node-scope series that `artifact list --all-epochs` lists under this number (a bare read returns the newest). This narrows to node scope, so pairing it with `--scope graph`/`--scope system` is refused. A number the series does not hold is refused, naming those it holds. |
| `--scope <choice>` | Resolve NAME from one scope only — `node`, `graph`, or `system`. Omitted searches all three, and a NAME present in more than one scope is ambiguous — unless `--node` or `--epoch` narrows to node scope. `--help` lists the choices. |
| `--content` | Print the raw asset text to stdout instead of JSON (errors on a git-commit artifact). |

## `winter runner artifact list`

Worker: list artifacts as kind-discriminated JSON — the newest entry of each node-scope series,
the graph mint's declarations, and Winter Fleet's system artifacts. ``--scope`` narrows to one scope,
``--all-epochs`` adds earlier entries, and ``--content`` includes the otherwise elided content.
Also includes this node-step's own staged submissions, marked ``"staged": true``; published
entries carry ``"staged": false``.

```text
winter runner artifact list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--content` | Include each artifact's full content instead of just its byte length. |
| `--scope <choice>` | Filter to one scope — `node` (this node-step's own artifacts), `graph` (the graph mint's baked-in declarations), or `system` (Winter Fleet's own published documents). Omitted reads all three. `--help` lists the choices. |
| `--all-epochs` | Include the earlier entries of each node-scope series, newest first, each naming its node and `epoch`. Graph and system scope keep no earlier entries, so pairing this with `--scope graph`/`--scope system` is refused. |

## `winter runner artifact staged`

Worker: list this node-step's own staged (not-yet-published) submissions, node scope only.
A fresh ``artifact create`` shows up here immediately; ``--content`` gives the full text.

```text
winter runner artifact staged [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--content` | Include each staged submission's full content instead of just its byte length. |
| `--scope <choice>` | Always `node` — `graph` and `system` hold no staged submission and are refused. `--help` lists the choices. |

## `winter runner ask`

Worker: ask a question, then exit — the question is recorded before this returns, and its id printed.

```text
winter runner ask [OPTIONS] <prompt>
```

| Option | Description |
| --- | --- |
| `--options <text>` | Pipe-separated answer options. |

## `winter runner chunk asks`

Worker: read every question asked on this chunk, with its answer, as JSON — oldest-first,
open and answered alike, each row naming the asking node. A person's answer binds every later
session on the chunk: read this before asking again, and never contradict an answer.

```text
winter runner chunk asks
```

## `winter runner chunk history`

Worker: read this chunk's own transition history as kind-discriminated JSON — the
merged, oldest-first timeline, one row per accepted transition, cross-graph migration, delivery
bounce, gate resolution, hub requeue, or restart, each carrying its own ``kind``. The in-flight
node-step this call is part of is not there yet: a transition is recorded only once an attempt completes.

```text
winter runner chunk history
```

## `winter runner chunk notes`

Worker: read every note a person left on this chunk resolving a gate, requeueing it, or
restarting it, as JSON — oldest-first, each row carrying its ``kind`` and who left it. A
person's note binds every later session on the chunk as an answer does: never contradict one.

```text
winter runner chunk notes
```

## `winter runner clear-floor`

Open a usage-limit floor now, before its reset: a subscription's with ``--subscription``, for every runner
spending it, or with ``--runner`` the floor of a runner spending none. Exactly one of the two.

A runner that spends a subscription refuses ``--runner``, naming the subscription to clear instead.

```text
winter runner clear-floor [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--subscription <text>` | The declared subscription whose usage-limit floor to open, for every runner spending it. |
| `--by <text>` | Who is clearing, recorded as the actor. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner finding get`

Worker: read one finding within the set this chunk's work items answer by FINDING_ID, as
JSON — a key within the worker's own brief, the way ``artifact get NAME`` is a key
within its own node-step.

```text
winter runner finding get <finding_id>
```

## `winter runner finding list`

Worker: list the findings the accepted, minted garden proposals behind
this chunk's work items answer, as JSON.

```text
winter runner finding list
```

## `winter runner garden findings`

Worker: list this run's finding bucket as JSON — the routine's findings in every scope.

```text
winter runner garden findings
```

## `winter runner garden proposals`

Worker: list this run's own routine's garden proposals as JSON, filtered by
STATE — closed ones carry their closure and pass reason.

```text
winter runner garden proposals [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--state <choice>` | Which of the routine's proposals to list. `--help` lists the choices. |

## `winter runner heartbeat`

Worker hook: report that this worker is still alive (identity from the environment).

Fails \*\*soft\*\*: a missing identity or an unreachable runner is reported to stderr and this still exits 0.

```text
winter runner heartbeat
```

## `winter runner pause`

Pause this runner: it starts no new workers until ``blizzard runner start``, and works with the hub
unreachable. Running workers are left alone — this is not a drain — but while paused a stalled worker is not
killed and an exhausted retry budget does not escalate. Separate from a pause set at the hub; each is cleared
where it was set.

```text
winter runner pause [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--by <text>` | Who is pausing, recorded as the actor. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner prompt clear`

Return the workspace's prompt, prompt_file and prompt_package to their defaults, so it carries no standing
prompt. Through a running host, which takes it up at its next tick, or into a stopped host's store, taken up at
its next start.

```text
winter runner prompt clear [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner prompt install`

Copy packaged sample NAME into the runtime root and point the workspace's record at the copy, which
`prompt diff` then checks for drift. A running host takes it up at its next tick, a stopped one at its next
start; a re-install over the copy the record already names takes effect the same way.

```text
winter runner prompt install [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--force` | Overwrite an existing workspace-prompt.md in the runtime root. |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner requeue`

Hand a needs_human chunk back to this runner after a human has worked it: one more try at its current
node, with its retry budget carried over. The runner keeps its claim, so the chunk never returns to the
hub's queue. Refused while a takeover of the chunk is open, when the chunk is not needs_human, or when
this runner holds no environment for it; repeating a pending requeue changes nothing.

```text
winter runner requeue [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--note <text>` | A note reaching every later session on the chunk, recorded under this runner. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner retire`

Retire one of this registered host's runners at its hub, then record it retired in the host store. Retirement is
final. Its identity, settings and history are kept. A running host is asked over its socket and drains the runner
at its next tick; a stopped host's store is written directly. Neither `.env` nor the host file is written: a
`[[runner]]` of a retired runner is no longer read, and the host warns of it until it is removed.

Refused, with nothing retired, on a host holding no host token, or while the runner holds chunks unless --force
releases them.

```text
winter runner retire [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |
| `--runner <text>` (required) | The host's runner to retire, by name or id; one the store holds retired, by id. |
| `--force` | Retire it even while it holds chunks, releasing them. |

## `winter runner scope list`

Worker: list every scope (slug, description, retired) as JSON.

```text
winter runner scope list
```

## `winter runner selftest`

Check CODING_HARNESS still works before an unattended period: runs it against a throwaway scratch repo
— a spawn, a trivial edit and commit, a verdict, an automated resume, and the resume command — touching
no chunk, environment, or hub. Prints each check and exits non-zero when any fails; refused for an
unknown coding harness.

```text
winter runner selftest [OPTIONS] <coding_harness>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner session-end`

Worker hook: record the session's exit (identity from the environment) — the worker's
"declared done" signal.

Fails \*\*soft\*\*, like the heartbeat.

```text
winter runner session-end
```

## `winter runner settings apply`

Apply a host settings document FILE, shaped like winter-host.toml, to the host whole.

```text
winter runner settings apply [OPTIONS] <file>
```

| Option | Description |
| --- | --- |
| `--dry-run` | Show what would change and write nothing. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |

## `winter runner settings changes`

Read the settings change history.

```text
winter runner settings changes [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--host` | The host's own settings record, not a runner's. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner settings export`

Print the host settings document, every entry not at its default, as TOML that applies back unchanged.

```text
winter runner settings export [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |

## `winter runner settings get`

Read the settings view, or one KEY.

```text
winter runner settings get [OPTIONS] [key]
```

| Option | Description |
| --- | --- |
| `--host` | The host's own settings record, not a runner's. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner settings set`

Set KEY to VALUE, a TOML literal (including inline tables and lists).

```text
winter runner settings set [OPTIONS] <key> <value>
```

| Option | Description |
| --- | --- |
| `--host` | The host's own settings record, not a runner's. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner settings unset`

Restore KEY to its default.

```text
winter runner settings unset [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--host` | The host's own settings record, not a runner's. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner start`

Clear the pause ``blizzard runner pause`` set: this runner starts new workers again.

Works with the hub unreachable. A runner also paused at the hub stays paused until
``blizzard hub runner resume <runner_id>`` clears that one too.

```text
winter runner start [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--by <text>` | Who is starting, recorded as the actor. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner status`

The machine-local view: capacities, held environments, open asks, escalations, open takeovers.
Every section is this runner's own local read, so the view renders fully with the
hub unreachable; hub reachability is itself reported, not assumed.

```text
winter runner status [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--json` | Print the view as one JSON object, or on failure one error object, instead of text; the exit code is the same. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner subscription create`

Create subscription SLUG from KEY=VALUE settings, each VALUE a TOML literal, named as its [[subscription]] table names them; judged as the host file is at boot.

```text
winter runner subscription create [OPTIONS] <key> [pairs]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter runner subscription edit`

Set each KEY=VALUE of subscription SLUG, each VALUE a TOML literal, and return each --unset KEY to its default; every other setting stands. A retired record stays retired.

```text
winter runner subscription edit [OPTIONS] <key> [pairs]
```

| Option | Description |
| --- | --- |
| `--unset <text>` | Return KEY to its default; repeatable. |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter runner subscription enable`

Reverse the retirement of subscription SLUG. Of an enabled one, writes nothing.

```text
winter runner subscription enable [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter runner subscription get`

Print subscription SLUG, retired or not.

```text
winter runner subscription get [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter runner subscription list`

List this host's subscriptions; --retired lists the retired ones too.

```text
winter runner subscription list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--retired` | Include retired records. |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter runner subscription retire`

Retire subscription SLUG, keeping its record and history; the host stops serving it. Of a retired one, writes nothing.

```text
winter runner subscription retire [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter runner takeover`

Take over a chunk this runner holds: resume its session interactively in this terminal. The runner
leaves the chunk alone until the session exits, and an interrupted session still ends the takeover.
Refused when this runner holds no environment for the chunk, a takeover is already open, there is no
session to resume, a worker is running (unless ``--force``), or its result is still waiting to reach
the hub.

```text
winter runner takeover [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--force` | End a running worker instead of refusing. |
| `--end` | End the chunk's open takeover instead of starting a session — the recovery for a stranded one. The runner resumes driving the chunk's session, and `runner requeue` is no longer refused for a takeover. Reports nothing open, exiting 0, when none is. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner tick`

Run one pass of the host's runner against the live hub and workspace, then exit.

While a host serves the directory, the pass is stepped on that host over its socket, by the runner --runner
names or the host's only one; --host steps the host-wide pass instead. Exits 0 only when the pass completed.
With no host serving, the pass runs here: refused on a store revision mismatch, like ``host``, while another
process holds the directory, or while any of the host's runners is halted.

```text
winter runner tick [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |
| `--host` | Run the host-wide pass of a running host instead of a runner's; refused when no host is running. |

## `winter runner token set`

Seal the runner's hub token, read from stdin — never an argument — in the host store.

On a running host the runner takes it up within its next check cycle, and a runner its hub refused as retired is
refused; on a stopped host it takes effect at the next start. Trailing CR/LF is stripped; an empty value is
refused. DIRECTORY (positional) and --dir are equivalent — pass one. The token is never printed.

```text
winter runner token set [OPTIONS] [directory]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |
| `--runner <text>` | The host's runner whose token to set, by name or id; may be omitted on a host of one runner. |

## `winter runner traces replay`

Export again the spans of every node-step run that ended in [since, until), under their original span
ids, so a span the trace backend already holds is not duplicated; ongoing export is unaffected. A range
over replay_max_window is sent in windows; a failure names the --since to resume from.

```text
winter runner traces replay [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--since <datetime>` (required) | Only records at/after this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--until <datetime>` (required) | Only records before this instant: a bare time is read in the caller's own local time, one ending Z or +hh:mm is that instant. |
| `--dry-run` | Count what would be told; export nothing. |
| `--json` | Print the response body as JSON. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner traces status`

Whether tracing is on, the endpoint's origin, the cursor and its lag, the last export, and the
last error. A credential in the endpoint is never shown.

```text
winter runner traces status [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--json` | Print the response body as JSON. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner transcript get`

Show SEGMENT_ID of CHUNK_ID as this runner holds it, turn by turn: each turn's time and kind, a tool turn's
name, input and output, a subagent's turns indented under the call that spawned it.

Reads the running runner, so the host must be up. Refused when the harness that recorded the segment is not
installed here.

```text
winter runner transcript get [OPTIONS] <chunk_id> <segment_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the response body as JSON. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner transcript list`

List the transcript segments this runner holds for CHUNK_ID — id, node, epoch, turn range, whether it is
closed or cut short, and size.

Reads the running runner, so the host must be up. A chunk this runner never ran lists none. Pass a segment id to
`transcript get` to read it.

```text
winter runner transcript list [OPTIONS] <chunk_id>
```

| Option | Description |
| --- | --- |
| `--json` | Print the response body as JSON. |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter runner work-items`

Worker: read a chunk's work items from its tracker, printed as JSON, one entry per pointer.

```text
winter runner work-items <chunk_id>
```

## `winter runner workspace create`

Create workspace ID from KEY=VALUE settings, each VALUE a TOML literal, named as its [[workspace]] table names them; judged as the host file is at boot.

```text
winter runner workspace create [OPTIONS] <key> [pairs]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter runner workspace edit`

Set each KEY=VALUE of workspace ID, each VALUE a TOML literal, and return each --unset KEY to its default; every other setting stands. A retired record stays retired.

```text
winter runner workspace edit [OPTIONS] <key> [pairs]
```

| Option | Description |
| --- | --- |
| `--unset <text>` | Return KEY to its default; repeatable. |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter runner workspace enable`

Reverse the retirement of workspace ID. Of an enabled one, writes nothing.

```text
winter runner workspace enable [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter runner workspace get`

Print workspace ID, retired or not.

```text
winter runner workspace get [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter runner workspace list`

List this host's workspaces; --retired lists the retired ones too.

```text
winter runner workspace list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--retired` | Include retired records. |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter runner workspace retire`

Retire workspace ID, keeping its record and history; the host stops serving it. Of a retired one, writes nothing.

```text
winter runner workspace retire [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |
