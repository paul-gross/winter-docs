---
title: "winter workspace repo add"
description: "Declare a repository in the configuration"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/repo/add.md"
sidebar:
  label: "repo add"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

`winter-workspace repo add <url>` appends a project repository to the shared configuration file. It edits that file
only: nothing is cloned. The URL is an `http`, `https`, `ssh`, or `git` URL, or the `user@host:path` form. A repository
of the same type with the same URL or name is refused, and so is a standalone whose location, with symbolic links
followed, is that of a declared standalone. A file that writes the repositories as an inline array, such as
`project_repository = [{ ... }]`, is refused. A refused addition leaves the file unchanged.

- `winter-workspace repo add <url> --name <name>` sets the name; otherwise it comes from the URL.
- `winter-workspace repo add <url> --main-branch <branch>` sets the main branch.
- `winter-workspace repo add <url> --pinned` pins the project; a standalone cannot take it.
- `winter-workspace repo add <url> --git-exclude <pattern> --cmd <command>` adds exclude patterns and setup commands;
  each option may be repeated.
- `winter-workspace repo add <url> --standalone --ref <ref> --path <path> --prefix <prefix>` declares a standalone;
  `--ref`, `--path`, and `--prefix` are for standalones only. The path is relative to the workspace root and may not
  leave it through `..`.
- `winter-workspace repo add <url> --local` edits the machine-local file, creating it when absent.
- `winter-workspace repo add <url> --json` prints the result as one document.

## Help

```text
Add a repository to the workspace configuration

Usage: winter-workspace repo add [OPTIONS] <URL>

Arguments:
  <URL>  The git URL of the repository

Options:
      --standalone          Add a standalone repository instead of a project
      --name <TEXT>         The name of the repository
      --main-branch <TEXT>  The main branch of the repository
      --ref <TEXT>          The ref to check out (standalone only)
      --git-exclude <TEXT>  A git exclude pattern; may be repeated
      --cmd <TEXT>          A setup command; may be repeated
      --pinned              Pin the project repository (project only)
      --path <TEXT>         The location under the workspace (standalone only)
      --prefix <TEXT>       The prefix of the repository (standalone only)
      --local               Edit the machine-local configuration file instead of the shared one
      --json                Print the result as one JSON document
  -h, --help                Print help
```
