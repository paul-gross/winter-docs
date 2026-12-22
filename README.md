# ❄️ winter-docs

The source of the documentation site for [Winter](https://github.com/c5xlabs/winter), a platform of agentic development
tools: the `winter` launcher, [Winter Workspace](https://github.com/c5xlabs/winter-workspace) and
[Winter Fleet](https://github.com/c5xlabs/winter-fleet). The site is published at
<https://paul-gross.github.io/winter-docs/>.

## 🚀 Getting started

Requires Node 22+ (see `engines` in `package.json`).

```sh
npm install       # install dependencies
npm run dev       # serve at http://localhost:4321/winter-docs/
npm run build     # output the static site to dist/
npm run preview   # preview the production build locally
```

It is built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/). A production build also
emits `llms.txt`, `llms-full.txt`, and `llms-small.txt` via the
[`starlight-llms-txt`](https://github.com/delucis/starlight-llms-txt) plugin, so agents can consume the docs.

## Contributing

winter-docs is built by its maintainers and the agents they run. Ideas and suggestions are very welcome.
[CONTRIBUTING.md](./CONTRIBUTING.md) says how a change lands here.

## License

Source-available under the Functional Source License 1.1 (FSL-1.1-ALv2). Each version converts to Apache License 2.0 two
years after it is made available. See [LICENSE](./LICENSE).
