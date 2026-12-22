# Winter Docs

The documentation site for [Winter](https://github.com/c5xlabs/winter), a platform of agentic development tools: the
`winter` launcher, [Winter Workspace](https://github.com/c5xlabs/winter-workspace) and
[Winter Fleet](https://github.com/paul-gross/blizzard).

Built with [Astro](https://astro.build/) + [Starlight](https://starlight.astro.build/) and deployed to GitHub Pages at
<https://paul-gross.github.io/winter-docs/>.

## Local development

Requires Node 22+ (see `engines` in `package.json`).

```sh
npm install       # install dependencies
npm run dev       # serve at http://localhost:4321/winter-docs/
```

## Build

```sh
npm run build     # output the static site to dist/
npm run preview   # preview the production build locally
```

A production build also emits `llms.txt`, `llms-full.txt`, and `llms-small.txt` via the
[`starlight-llms-txt`](https://github.com/delucis/starlight-llms-txt) plugin, so agents can consume the docs.

## Where pages come from

Most pages under `src/content/docs/` are written here. These directories are generated from the products and must not be
edited by hand, because the next import overwrites them:

- `workspace/reference/` and `workspace/demos/`
- `fleet/guide/`, `fleet/operate/` and `fleet/reference/`

`sources.json` pins the release each product is documented at. To move to a new release, change its pin, then import:

```sh
npm run sync             # both products; add `workspace` or `fleet` for one
```

The import clones each product at its pin, and needs `winter` on the `PATH` for the Workspace help text. Set
`SYNC_WORKSPACE_DIR` or `SYNC_FLEET_DIR` to use a clone you already have. Then review the hand-written pages of that
section, which name the version in their text.

Write internal links from the root of the site, such as `/workspace/quick-start/`. The build adds the base path.

## Check links

```sh
npm run build && npm run check:links
```

`DOCS_OUT` and `DOCS_BASE`, described below, apply to both commands. The check fails on any internal link or anchor that
doesn't resolve in the built site.

## Markdown style

Every `.md` file written here — the README and the pages under `src/content/docs/` that are not generated — is held to
the mechanical style gates `dprint.json` and `.rumdl.toml` declare. Run both before pushing; one of them writes its own
fix:

```sh
dprint check          # dprint fmt to apply
rumdl check .         # rumdl check . --fix for the autofixable subset
```

They also run through `winter lint`: the `winter-context` extension contributes the check, and committing these two
configs is what opts this repo into it. `.mdx` is deliberately outside the gate — the formatter does not own JSX.

## Deployment

Pushes to `master` trigger the GitHub Actions workflow in `.github/workflows/deploy.yml`, which builds the site and
publishes it to GitHub Pages.

The address is set by environment variables, so the site can move without changing any page:

| Variable    | Default                        | Meaning                            |
| ----------- | ------------------------------ | ---------------------------------- |
| `DOCS_SITE` | `https://paul-gross.github.io` | Origin the site is served from     |
| `DOCS_BASE` | `/winter-docs`                 | Path under that origin             |
| `DOCS_OUT`  | `./dist`                       | Directory the pages are built into |

To serve it under `/docs` on a host that publishes `dist/` at its root, set `DOCS_BASE=/docs` and
`DOCS_OUT=./dist/docs`. CI builds the site and checks its links at both paths.

## License

Source-available under the Functional Source License 1.1 (FSL-1.1-ALv2). Each release converts to Apache License 2.0 two
years after it ships. See LICENSE.
