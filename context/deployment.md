# Deployment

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
