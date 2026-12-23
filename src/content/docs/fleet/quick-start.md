---
title: Quick start
description: Run a hub and a runner on one machine, and give an agent its first piece of work.
---

This sets up a complete fleet on one Linux machine. You need Git, [`winter`](/winter/install/) 0.2.0 or newer,
[`uv`](https://docs.astral.sh/uv/), and Claude Code installed as `claude` and signed in.

:::caution

A runner starts agents that work without asking you, on your Claude subscription or API account. There is no spending
cap by default. [Set one](/fleet/operate/deployment/spend/) before you leave it running.

:::

## Install the services

Run this in the directory your fleet will live in:

```sh
mkdir my-fleet && cd my-fleet
v=0.7.0

curl -fsSLO "https://github.com/c5xlabs/winter-fleet/releases/download/v$v/winter-fleet-$v-requirements.txt"
uv venv --python 3.12
. .venv/bin/activate
uv pip sync --require-hashes "winter-fleet-$v-requirements.txt"
```

## Install the clients

In the same directory, install `winter hub` and `winter runner`, and select their versions in a file named `.winterrc`:

```sh
winter install hub "$v"
winter install runner "$v"
printf '[versions]\nhub = "%s"\nrunner = "%s"\n' "$v" "$v" > .winterrc
```

The file covers this directory and everything below it, the agents' own worktrees included. `winter current` should now
show `hub` and `runner` as `installed`.

## Start the hub

```sh
winter-fleet hub init hub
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
winter-fleet runner init runner
```

Tell it which repository to work in, one you can push to, by adding this to the end of `runner/winter-host.toml`:

```toml
[[workspace]]
id = "workspace-local"
provider = "basic"
base_branch = "main" # the branch the work starts from

[[workspace.repo]]
name = "todo-mvc"
url = "https://github.com/you/todo-mvc.git"
```

Then start it in a third terminal:

```sh
. .venv/bin/activate
winter-fleet runner host runner
```

## Let it land

The agents push their branches themselves, but the hub needs access to your repository to open the pull request and land
it. In the second terminal, follow [Land work on GitHub](/fleet/landing/) before you start any work. Without it,
delivery fails and the work goes back to the agent, which spends tokens on it again.

## Give it work

Still in the second terminal:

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

## If something stops

- `winter hub status` shows whether the runner is connected.
- `winter hub chunk get <chunk>` shows where a chunk is and why it stopped.
- `winter runner takeover <chunk> --dir runner` opens a stopped agent's session in your terminal. `--dir` names the
  runner's directory.

[Control work](/fleet/guide/work/control/) explains how to pause, retry and stop a chunk.
