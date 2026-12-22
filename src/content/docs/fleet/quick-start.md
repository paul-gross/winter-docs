---
title: Quick start
description: Run a hub and a runner on one machine, and give an agent its first piece of work.
---

This sets up a complete fleet on one machine. You need [`winter`](/winter/install/), [`uv`](https://docs.astral.sh/uv/),
and Claude Code installed as `claude` and signed in.

:::caution

A runner starts agents that work without asking you, on your Claude subscription or API account. There is no spending
cap by default. [Set one](/fleet/operate/deployment/spend/) before you leave it running.

:::

## Install the clients

`winter` doesn't yet know where the Fleet clients are published, so you name the repository and then copy the result to
where `winter` looks. Run this in the directory your fleet will live in:

```sh
mkdir my-fleet && cd my-fleet
v=0.7.0

WINTER_HUB_RELEASE_REPO=paul-gross/blizzard winter install hub $v
WINTER_RUNNER_RELEASE_REPO=paul-gross/blizzard winter install runner $v

cache=~/.cache/winter
for role in hub runner; do
	mkdir -p $cache/versions/$role
	cp -a $cache/rehearsals/paul-gross/blizzard/winter/versions/$role/$v $cache/versions/$role/
done
```

Select both versions in a file named `.winterrc`:

```toml
[versions]
hub = "0.7.0"
runner = "0.7.0"
```

`winter current` should now show `hub` and `runner` as `installed`.

## Install the services

```sh
curl -fsSLO "https://github.com/paul-gross/blizzard/releases/download/v$v/winter-fleet-$v-requirements.txt"
uv venv --python 3.12
uv pip sync --require-hashes "winter-fleet-$v-requirements.txt"
. .venv/bin/activate
```

## Start the hub

```sh
mkdir hub && winter-fleet hub init hub
winter-fleet hub host hub
```

Leave it running and open the board at <http://127.0.0.1:8421>.

In a second terminal, in the same directory, load the packaged workflows:

```sh
. .venv/bin/activate
winter hub graph sync
```

## Start a runner

```sh
mkdir runner && winter-fleet runner init runner
```

Tell it which repository to work in by adding this to the end of `runner/winter-host.toml`:

```toml
[[workspace]]
id = "workspace-local"
provider = "basic"

[[workspace.repo]]
name = "todo-mvc"
url = "https://github.com/you/todo-mvc.git"
```

Then start it in a third terminal:

```sh
. .venv/bin/activate
winter-fleet runner host runner
```

## Give it work

Back in the second terminal:

```sh
echo "Add a CONTRIBUTING.md that says how to run the tests." |
	winter hub item create --title "Add a CONTRIBUTING.md" --body-file -
```

This prints the id of a new chunk, such as `ch_01…`. A chunk waits until you promote it:

```sh
winter hub chunk promote ch_01…
winter hub chunk list
```

The runner claims it and starts an agent. Follow it on the board, or with `winter hub chunk get ch_01…`.

## Let it land

The agent can now do the work, but the hub has no access to your repository, so it can't deliver the result.
[Land work on GitHub](/fleet/landing/) sets that up.

## If something stops

- `winter hub status` shows whether the runner is connected.
- `winter hub chunk get <chunk>` shows where a chunk is and why it stopped.
- `winter runner takeover <chunk> --dir runner` opens a stopped agent's session in your terminal. `--dir` names the
  runner's directory.

[Control work](/fleet/guide/work/control/) explains how to pause, retry and stop a chunk.
