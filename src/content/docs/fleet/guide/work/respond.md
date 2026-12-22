---
title: "Respond to work"
description: "When a worker question or a human decision is holding work open"
editUrl: "https://github.com/paul-gross/blizzard/blob/v0.7.0/projects/fleet-cli-core/context/topics/work/respond.md"
sidebar:
  label: "Respond to work"
---

A worker's **question** and a graph's **decision** are different records. Both make work wait; answering one never
resolves the other. List what is actually open for the project:

```sh
winter hub question list --project <project-id> --tenant <tenant-id> --hub-url https://factory.example.invalid
```

```sh
winter hub decision list --project <project-id> --tenant <tenant-id> --hub-url https://factory.example.invalid
```

Match the interaction to the chunk and node you mean, and read the chunk's evidence, earlier answers and notes first.
Use the returned interaction id; never derive one from a chunk id.

| Interaction | What it asks                                                      | How to respond                                                                |
| ----------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Question    | A worker hit an uncertainty it may not settle itself.             | Free-text answer that settles it; it binds every later session on the chunk.  |
| Decision    | The graph reached a human gate and offers a fixed set of choices. | Pick one offered choice; it selects the graph's route. A note may explain it. |

```sh
winter hub question answer <question-id> <answer> --tenant <tenant-id> --hub-url https://factory.example.invalid
```

```sh
winter hub decision resolve <decision-id> <choice> --note <note> --tenant <tenant-id> --hub-url https://factory.example.invalid
```

A choice is a value read from that decision, not an invented synonym. A choice overriding failed checks is an approval,
not an acknowledgement — make it only with the authority your tenant's approval policy grants.

Only the first answer or resolution counts; a later one is refused and names who answered. Then reread the accepted
result and the chunk rather than opening a competing interaction. If you cannot settle it or lack authority, ask the
responsible person instead of inventing an answer to clear the wait.

## Related topics

- [Inspect work](/fleet/guide/work/inspect/): when you need a chunk's progress, history or evidence before deciding anything
- [Control work](/fleet/guide/work/control/): when you are authorized to pause, resume, retry, release, move or end a chunk
