---
title: "winter workspace lint"
description: "Run the lint checks over projects, environments, or changed files"
editUrl: "https://github.com/c5xlabs/winter-workspace/blob/v0.1.0-rc.1/crates/core/topics/lint.md"
sidebar:
  label: "lint"
---

Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.

`winter-workspace lint [SCOPES]...` runs the lint checks over the scopes it selects and reports each scope's findings.
It reads only: no lock is taken and no file is written.

## Scopes

- With no `SCOPES`, `--all`, or `--changed`, the scope is the feature environment the invocation directory is inside,
  or every environment when it is inside none.
- `SCOPES` are project names or environment names, each a bare name or a glob. A name that is both a project and an
  environment is refused. When every name is a glob and none matches, the run prints `No scope matched: <names>` and
  exits 0.
- `--all` selects every environment.
- `--changed` selects the files the current git repository has changed. It must run inside a git repository, and it
  reads only through `rev-parse`, `status`, `diff`, and `check-ignore`.

`SCOPES`, `--all`, and `--changed` are mutually exclusive. An empty name, a name holding `/`, or an unknown name is
refused.

## Checks

Each scope runs the three `core` checks, `extractability`, `file-size`, and `required-services`, then the lint scripts
of the workspace, then the lint scripts of each adopted extension. A finding has a source, a check, a status of `pass`,
`warn`, or `fail`, a message, and optionally a file, a line, and a remediation.

`[lint.ignore]` rules in the workspace configuration suppress findings by path. A suppressed finding is counted and not
reported unless `--show-ignored` is given. A rule that matches nothing is reported as a stale-rule warning.

## Report

The human report is one block per scope, written when the scope finishes: a `lint scope: <label>` header, the findings
grouped by source, one line each with a glyph, the check, its location, and its message, and a `→` remediation line
under a failed finding. With `--show-ignored`, an `[ignored]` group lists each rule and what it suppressed. A footer
closes the block: `✓ no findings`, `! <warns> warn / <total> finding(s)`, or, on stderr,
`✗ <fails> fail / <warns> warn / <total> finding(s)`; `/ <n> ignored` is appended when a finding was suppressed. A scope
no extension contributes a check to prints `no lint checks are contributed by any installed extension`.

## Options

- `--json` prints one event per line instead of the report: `started` with `scope`, `label`, and `paths`; one `finding`
  for each finding with `source`, `check`, `status`, `message`, `file`, `line`, and `remediation` (`null` when absent);
  with `--show-ignored`, one `ignored` for each suppressed finding with the same keys and the `rule` that matched it;
  then `finished` with `contributors`, `total`, `fails`, `warns`, and `ignored`. No footer is printed.
- `--show-ignored` reports the suppressed findings.

## Exits

Exit 0 when every scope ran and none has a failing finding; warnings and suppressed findings do not fail the run. Exit 1
when some scope has a failing finding; every scope is still reported. Exit 1, with nothing on stdout, for a refused
selection or a configuration that does not load.

## Help

```text
Run the lint checks over projects, feature envs, or changed files

Usage: winter-workspace lint [OPTIONS] [SCOPES]...

Arguments:
  [SCOPES]...  Project or env names or globs to lint

Options:
      --all           Lint every project and env
      --changed       Lint the files the current repository has changed
      --json          Print each event as one line of JSON
      --show-ignored  Report the findings an ignore rule suppressed
  -h, --help          Print help
```
