# Where pages come from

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
