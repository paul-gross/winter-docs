---
title: "winter-fleet commands"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/contracts/cli/winter-fleet.json"
sidebar:
  label: "winter-fleet"
---

## `winter-fleet hub config check`

Check every key the hub's configuration file holds, as the hub validates them when it loads — offline and
read-only.

Opens no store, binds no listener and writes nothing, so it is safe beside a running hub or before starting a
stopped one. A key the store owns once seeded is checked as the file holds it, though a running hub takes the
store's value in its place. Exits 1 naming the problem when any key is refused.

```text
winter-fleet hub config check [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Hub runtime directory (overrides $WH_DIR). |
| `--allow-external-db` | Accept a config whose db_url names a database outside this directory. |

## `winter-fleet hub config check-forges`

Name every record the forge migration would refuse — offline, read-only, while the hub serves.

Reads the store's address columns directly, so run it from the build you are about to install against the store
the current hub still serves. Exits 1 when it names any record, so a deploy script can gate on it.

```text
winter-fleet hub config check-forges [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Hub runtime directory (overrides $WH_DIR). |
| `--allow-external-db` | Proceed even if the config's db_url names a database outside this directory. |

## `winter-fleet hub config import-legacy`

Carry this hub's [[work_source]] blocks and WH_FORGE_\* variables into records — offline, on the hub host.

Runs once, in one transaction, against a migrated store and an existing hub key, writing into the hub's
only tenant or the one --tenant names. A record the tenant already holds is skipped, never overwritten;
any refusal writes nothing. A second run writes nothing.

```text
winter-fleet hub config import-legacy [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Hub runtime directory (overrides $WH_DIR). |
| `--tenant <text>` | The tenant to import into, by id; required when the hub holds several. |

## `winter-fleet hub host`

Become the hub daemon: HTTP API + SSE + the embedded web app.

DIRECTORY (positional) and --dir are equivalent — pass one; giving both requires
they agree. Defaults to $WH_DIR, then the cwd.

```text
winter-fleet hub host [OPTIONS] [directory]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Hub runtime directory (overrides $WH_DIR). |
| `--host <text>` | Bind host (overrides config). |
| `--port <integer>` | Bind port (overrides config). |
| `--listening-file <file>` | Once serving, write the daemon's URL (http://HOST:PORT, the port actually bound) to this file, atomically. Pair with --port 0 to let the kernel pick a free port. |
| `--allow-external-db` | Proceed even if the config's db_url names a database outside this directory. |

## `winter-fleet hub init`

Scaffold config + data dir + a migrated store under DIRECTORY. Idempotent.

DIRECTORY defaults to $WH_DIR, then the cwd.

```text
winter-fleet hub init [OPTIONS] [directory]
```

| Option | Description |
| --- | --- |
| `--allow-external-db` | Proceed even if the config's db_url names a database outside this directory. |

## `winter-fleet hub migrate`

Apply or reverse migrations, or inspect this build's migration tree.

```text
winter-fleet hub migrate [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Hub runtime directory (overrides $WH_DIR). |
| `--down <text>` | Reverse migrations down to this revision (e.g. base). |
| `--head` | Print this build's hub migration head without opening a store. |
| `--knows <text>` | Exit successfully if this build holds REV; print nothing. |
| `--allow-external-db` | Proceed even if the config's db_url names a database outside this directory. |

## `winter-fleet hub secret rotate-key`

Re-seal every open tenant's secrets under the hub's current key — offline, on the hub host.

Directory mode mints a new generation and promotes it once every tenant is re-sealed; env mode
re-seals under $WH_SECRET_KEY, opening older rows through $WH_SECRET_KEY_PREVIOUS. A race
with a replace leaves the old key current and exits non-zero — re-run it.

```text
winter-fleet hub secret rotate-key [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Hub runtime directory (overrides $WH_DIR). |

## `winter-fleet runner add`

Add runner NAME to this registered host at its hub and in its store, running or stopped; neither `.env` nor the
host file is written.

Refused, with nothing added, with no host token, a NAME another runner holds, a --workspace with no active record,
or a host key that cannot seal.

```text
winter-fleet runner add [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |
| `--project <text>` (required) | A project the runner serves, by id or slug; repeat for several. |
| `--workspace <text>` | The host's workspace each --project runs in: once for all of them, or once per --project in order. Default: the host's only workspace. |
| `--agents <integer>` | How many agents the runner runs at once, shared by every --project: once for the count, or once per --project to sum them into it. Default: 1. |

## `winter-fleet runner external-usage probe`

Sample one declared subscription's rate-limit usage, by SLUG, and print it.

Read-only, writes nothing. It reads the subscriptions the host declares; SLUG may be left out
when the host declares exactly one.

```text
winter-fleet runner external-usage probe [OPTIONS] [slug]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |

## `winter-fleet runner harness status`

Report the bundle sources, the published snapshot, and the autonomy setting.

Prints names and paths only, never file contents. Exits 1 when a bundle is configured
but no snapshot is published.

```text
winter-fleet runner harness status [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter-fleet runner host`

Run the runner host until stopped: each runner works its chunks, and its local API answers `runner` verbs.

DIRECTORY (positional) and --dir are equivalent — pass one; giving both requires
they agree. Defaults to $WR_DIR, then the cwd. A directory that has not graduated to a host is
refused, naming the graduation procedure.

```text
winter-fleet runner host [OPTIONS] [directory]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |
| `--host <text>` | Bind host (overrides config). |
| `--port <integer>` | Bind port (overrides config). |
| `--loop <choice>` | Run passes on timers (timed) or only on request (stepped); overrides the host file's `loop` for this run. `--help` lists the choices. |
| `--check` | Run every check a start would — the host file, the store's revision, each runner's token resolved to its id — report each error, and start nothing. |
| `--listening-file <file>` | Once serving, write the daemon's URL (http://HOST:PORT, the port actually bound) to this file, atomically. Pair with --port 0 to let the kernel pick a free port. |

## `winter-fleet runner ingest`

Move one runner from SOURCE — another host's directory, a `store reset --runner` archive, or a runner directory
that has not graduated — into this host:
its rows, its workspace, subscription and `[[runner]]` where this host lacks them, and its token; then delete its
rows from SOURCE, moving a source left with no runner aside. An archive's `[[runner]]` and token must already be
here. Refused while either host runs, or the hub does not hold the runner under this host; a re-run completes an
interrupted ingest.

```text
winter-fleet runner ingest [OPTIONS] <source>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |
| `--runner <text>` (required) | The runner to take in, by name or id. |
| `--workspace-id <text>` | The new id the runner's workspace takes here, when this host gives its id to another workspace. |

## `winter-fleet runner init`

Scaffold the host file + data dir + a migrated store under DIRECTORY, then register the host at its hub and
join each of its runners under it. Idempotent.

A host token the hub knows — $WR_HOST_TOKEN, the host file's `host_token`, then DIRECTORY/.env — keeps its host.
Holding none, the host is added at the hub under your `winter hub login` session when you hold one, in the
tenant --tenant names or else the only one you may enter, named after its first `[[runner]]`; its token is
written to DIRECTORY/.env as WR_HOST_TOKEN. A runner holding no token is added under the host, its token
sealed in the host store and its id written to its `[[runner]]`; a runner whose sealed token the hub knows is
kept when it stands under the host, and --allow-readd replaces a sealed token the hub does not know. A held
token in another tenant than --tenant names stops: neither a host nor a runner moves between tenants. A fresh
host serves the projects --project names, else `default`. A directory a pre-host runner left behind is refused,
naming graduation, unless --allow-readd sets its store aside. DIRECTORY defaults to $WR_DIR, then the
cwd.

```text
winter-fleet runner init [OPTIONS] [directory]
```

| Option | Description |
| --- | --- |
| `--hub <text>` | The hub a fresh config names (overrides $WH_URL). |
| `--allow-readd` | Add the host, or a runner, again when its hub does not know its token — only after that hub's data was reset. A host added again sets the store aside and adds every runner again under it; a runner beside another is never added again in place, since the store it would set aside is theirs too. |
| `--tenant <text>` | Add the host and its runners in this tenant, by id; needed only when you may enter several. |
| `--project <text>` | A project the runner serves, by id or slug; repeat for several. Default: `default` in a fresh config. |

## `winter-fleet runner migrate`

Apply or reverse migrations, or inspect this build's migration tree.

A directory that has not graduated to a host is refused and left as it is. A graduated one holding a pre-host
`data/runner.db` and no `data/host.db` adopts that store first. Adoption and --down hold the directory and are
refused while a host is running; a plain upgrade is refused only while a pre-host daemon answers.

```text
winter-fleet runner migrate [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |
| `--down <text>` | Reverse migrations down to this revision (e.g. base). |
| `--head` | Print this build's runner migration head without opening a store. |
| `--knows <text>` | Exit successfully if this build holds REV; print nothing. |

## `winter-fleet runner opencode attend`

Take over a fleet OpenCode 2 session in the operator's own OpenCode.

Interrupts the session's tree, best effort, replaces its rules with the attended set, switches it to --model when
it runs another, then runs the --opencode executable on it. Refuses a session no Winter Fleet runner minted. The
runner's takeover composes this; a later driven resume re-applies the unattended rules and the lease's agent.

```text
winter-fleet runner opencode attend [OPTIONS] <session_id>
```

| Option | Description |
| --- | --- |
| `--model <text>` | The lease's model as provider/model[#variant]; the session is switched to it when it runs another. |
| `--opencode <text>` | The OpenCode 2 executable that opens the session. |

## `winter-fleet runner opencode compatibility`

Prove an admitted OpenCode version in a disposable git repository and retain sanitized evidence.

The binary's major version selects the proof: OpenCode 1 runs in an isolated scratch home, OpenCode 2 on the
operator's own managed service.

```text
winter-fleet runner opencode compatibility [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--binary <file>` (required) | Explicit OpenCode executable to probe. |
| `--model <text>` (required) | Explicit provider/model reference. |
| `--variant <text>` (required) | Explicit OpenCode model variant. |
| `--evidence-dir <directory>` (required) | Directory for sanitized proof evidence. |
| `--live-provider`, `--allow-live-provider` (required) | Required explicit opt-in to provider-reaching probes. |
| `--opencode1-binary <file>` | OpenCode 2 only: an OpenCode 1 executable that seeds the disposable store the migration row opens. |
| `--opencode1-model <text>` | OpenCode 2 only: the provider/model OpenCode 1 seeds that store with. |

## `winter-fleet runner opencode drive`

Worker: drive one OpenCode 2 turn on the operator's managed service and print its result.

The worker entrypoint the OpenCode 2 binding launches for each spawn, resume, judgement, and nudge, not meant to
be run by hand; its exit ends the turn. SIGINT interrupts the session tree and ends the turn interrupted.

```text
winter-fleet runner opencode drive [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--request <file>` (required) | The turn's request file, written by the runner; read once, then removed. |

## `winter-fleet runner prompt clear`

Return the workspace's prompt, prompt_file and prompt_package to their defaults, so it carries no standing
prompt. Through a running host, which takes it up at its next tick, or into a stopped host's store, taken up at
its next start.

```text
winter-fleet runner prompt clear [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner-url <text>` | Runner local API over TCP (overrides $WR_URL). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter-fleet runner prompt diff`

Diff this runtime's effective workspace prompt against packaged sample NAME.

Effective means the prompt a new worker starts with: the one the workspace's record resolves to. Exits 1 when
they differ, so a deploy can check a forked copy for drift.

```text
winter-fleet runner prompt diff [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter-fleet runner prompt get`

Print packaged sample NAME's prose to stdout.

```text
winter-fleet runner prompt get <name>
```

## `winter-fleet runner prompt install`

Copy packaged sample NAME into the runtime root and point the workspace's record at the copy, which
`prompt diff` then checks for drift. A running host takes it up at its next tick, a stopped one at its next
start; a re-install over the copy the record already names takes effect the same way.

```text
winter-fleet runner prompt install [OPTIONS] <name>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--force` | Overwrite an existing workspace-prompt.md in the runtime root. |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter-fleet runner prompt list`

List the workspace-prompt samples shipped in this wheel.

```text
winter-fleet runner prompt list
```

## `winter-fleet runner prompt status`

Report which setting of the workspace's record the effective workspace prompt comes from, and how large it is.

Exits 1 when a setting is stated but resolves to nothing — the shape a rollback to a wheel that does not read
the stated setting produces.

```text
winter-fleet runner prompt status [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter-fleet runner retire`

Retire one of this registered host's runners at its hub, then record it retired in the host store. Retirement is
final. Its identity, settings and history are kept. A running host is asked over its socket and drains the runner
at its next tick; a stopped host's store is written directly. Neither `.env` nor the host file is written: a
`[[runner]]` of a retired runner is no longer read, and the host warns of it until it is removed.

Refused, with nothing retired, on a host holding no host token, or while the runner holds chunks unless --force
releases them.

```text
winter-fleet runner retire [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |
| `--runner <text>` (required) | The host's runner to retire, by name or id; one the store holds retired, by id. |
| `--force` | Retire it even while it holds chunks, releasing them. |

## `winter-fleet runner store reset`

Move the store under DIRECTORY aside under a timestamped name, then migrate a fresh one; nothing is deleted.

With --runner, that runner's rows move to an archive store beside the host's, which `runner ingest` takes back,
and its outbox counters stay. Refused while the host holds the directory or a pre-host daemon answers on its
socket, and for a store that is not a SQLite file. DIRECTORY defaults to $WR_DIR, then the cwd.

```text
winter-fleet runner store reset [OPTIONS] [directory]
```

| Option | Description |
| --- | --- |
| `--runner <text>` | Reset only this runner, by name or id: its rows move to an archive store beside the host's. |

## `winter-fleet runner subscription create`

Create subscription SLUG from KEY=VALUE settings, each VALUE a TOML literal, named as its [[subscription]] table names them; judged as the host file is at boot.

```text
winter-fleet runner subscription create [OPTIONS] <key> [pairs]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter-fleet runner subscription edit`

Set each KEY=VALUE of subscription SLUG, each VALUE a TOML literal, and return each --unset KEY to its default; every other setting stands. A retired record stays retired.

```text
winter-fleet runner subscription edit [OPTIONS] <key> [pairs]
```

| Option | Description |
| --- | --- |
| `--unset <text>` | Return KEY to its default; repeatable. |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter-fleet runner subscription enable`

Reverse the retirement of subscription SLUG. Of an enabled one, writes nothing.

```text
winter-fleet runner subscription enable [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter-fleet runner subscription get`

Print subscription SLUG, retired or not.

```text
winter-fleet runner subscription get [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter-fleet runner subscription list`

List this host's subscriptions; --retired lists the retired ones too.

```text
winter-fleet runner subscription list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--retired` | Include retired records. |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter-fleet runner subscription retire`

Retire subscription SLUG, keeping its record and history; the host stops serving it. Of a retired one, writes nothing.

```text
winter-fleet runner subscription retire [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter-fleet runner tick`

Run one pass of the host's runner against the live hub and workspace, then exit.

While a host serves the directory, the pass is stepped on that host over its socket, by the runner --runner
names or the host's only one; --host steps the host-wide pass instead. Exits 0 only when the pass completed.
With no host serving, the pass runs here: refused on a store revision mismatch, like ``host``, while another
process holds the directory, or while any of the host's runners is halted.

```text
winter-fleet runner tick [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |
| `--host` | Run the host-wide pass of a running host instead of a runner's; refused when no host is running. |

## `winter-fleet runner token set`

Seal the runner's hub token, read from stdin — never an argument — in the host store.

On a running host the runner takes it up within its next check cycle, and a runner its hub refused as retired is
refused; on a stopped host it takes effect at the next start. Trailing CR/LF is stripped; an empty value is
refused. DIRECTORY (positional) and --dir are equivalent — pass one. The token is never printed.

```text
winter-fleet runner token set [OPTIONS] [directory]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |
| `--runner <text>` | The host's runner whose token to set, by name or id; may be omitted on a host of one runner. |

## `winter-fleet runner transcript backfill`

Import the transcripts of sessions this runner ran before it shipped transcripts, best-effort.

Rerunnable: an already-imported session is skipped, and one left unfinished resumes. Run it as the
runner's own user with its environment; refused while the host is running.

```text
winter-fleet runner transcript backfill [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--dry-run` | Report what would import; open, drain and ship nothing. |
| `--limit <integer>` | Import at most this many sessions; defer the rest. |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter-fleet runner transcript reship`

Re-read SEGMENT_ID's session and ship it again under a new segment id.

For a segment the hub holds in a form this runner has outgrown — most often one an older,
smaller per-record cap shrank. The hub never overwrites an accepted record, so superseding
one means a second segment: BOTH then show on the board. Same operating rules as `backfill`.

```text
winter-fleet runner transcript reship [OPTIONS] <segment_id>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Runner runtime directory (overrides $WR_DIR). |
| `--runner <text>` | The host's runner to address, by name or id; may be omitted on a host of one runner. |

## `winter-fleet runner workspace create`

Create workspace ID from KEY=VALUE settings, each VALUE a TOML literal, named as its [[workspace]] table names them; judged as the host file is at boot.

```text
winter-fleet runner workspace create [OPTIONS] <key> [pairs]
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter-fleet runner workspace edit`

Set each KEY=VALUE of workspace ID, each VALUE a TOML literal, and return each --unset KEY to its default; every other setting stands. A retired record stays retired.

```text
winter-fleet runner workspace edit [OPTIONS] <key> [pairs]
```

| Option | Description |
| --- | --- |
| `--unset <text>` | Return KEY to its default; repeatable. |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter-fleet runner workspace enable`

Reverse the retirement of workspace ID. Of an enabled one, writes nothing.

```text
winter-fleet runner workspace enable [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter-fleet runner workspace get`

Print workspace ID, retired or not.

```text
winter-fleet runner workspace get [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter-fleet runner workspace list`

List this host's workspaces; --retired lists the retired ones too.

```text
winter-fleet runner workspace list [OPTIONS]
```

| Option | Description |
| --- | --- |
| `--retired` | Include retired records. |
| `--dir <text>` | Host directory (overrides $WR_DIR). |

## `winter-fleet runner workspace retire`

Retire workspace ID, keeping its record and history; the host stops serving it. Of a retired one, writes nothing.

```text
winter-fleet runner workspace retire [OPTIONS] <key>
```

| Option | Description |
| --- | --- |
| `--dir <text>` | Host directory (overrides $WR_DIR). |
