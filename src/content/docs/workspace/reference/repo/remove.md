---
title: "winter workspace repo remove"
description: "Remove a repository from the configuration"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/repo/remove.md"
sidebar:
  label: "repo remove"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

`winter-workspace repo remove <target>` removes one repository block from the shared configuration file. The target is
`project/<name>` or `standalone/<name>`. It edits that file only: no checkout or worktree is deleted.

Only the one file is searched, so use `winter-workspace repo remove <target> --local` for a repository declared in the
machine-local file. A target the file does not declare is an error. So is a file that writes the repositories as an
inline array, such as `project_repository = [{ ... }]`: the command fails without changing it or printing a result.

`winter-workspace repo remove <target> --json` prints the result as one document.

## Help

```text
Remove a repository from the workspace configuration

Usage: winter-workspace repo remove [OPTIONS] <TARGET>

Arguments:
  <TARGET>  The repository, as <type>/<name>; the type is project or standalone

Options:
      --local  Edit the machine-local configuration file instead of the shared one
      --json   Print the result as one JSON document
  -h, --help   Print help
```
