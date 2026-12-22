# Verifying winter-docs

The verification methods for a change to this repository.

## Commands

Run from the repository root, after `npm install`.

| Method                        | Command                                                                 |
| ----------------------------- | ----------------------------------------------------------------------- |
| `winter-docs:markdown-format` | `npx --yes dprint@0.55.2 check`                                         |
| `winter-docs:markdown-lint`   | `uvx rumdl@0.2.54 check .`                                              |
| `winter-docs:links`           | `npm run build && npm run check:links`                                  |
| `winter-docs:imported-pages`  | `npm run sync && git add --all && git diff --cached --exit-code --stat` |

[CI](../../.github/workflows/ci.yml) runs all four on every push and pull request. Change a tool version in both files.

- The markdown checks cover every `.md` file written here, and skip the generated pages and `.mdx`, which the formatter
  does not own. `npx --yes dprint@0.55.2 fmt` applies the format, and `uvx rumdl@0.2.54 check . --fix` the lint fixes it
  can. `winter workspace lint` runs them too, in a workspace that installs winter-context.
- The link check fails on any internal link or anchor that doesn't resolve in the built site. `DOCS_OUT` and
  `DOCS_BASE`, described in [deployment.md](../deployment.md), apply to both of its commands, and CI runs them at both
  paths the site can be served under.
- The imported-pages check stages the working tree, so run it on a clean one. It needs network access and `winter` on
  the `PATH`, and fails when a generated page was edited by hand or a pin moved without an import.

## Manual testing

### Reading a page (`winter-docs:manual`)

Owed after changing a page or the site's configuration. In the site `tool:dev-server` serves, read each changed page, or
for a configuration change the pages it affects. A pass shows their content, navigation entries, and code blocks as
intended.

## Tools

`tool:dev-server` — `npm run dev` serves the site locally and reloads on a change.
