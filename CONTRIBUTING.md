# Contributing

## Read first

- [context/index.md](./context/index.md): planning or making any change here
- [context/pages.md](./context/pages.md): editing a page, since some directories are generated and the next import
  overwrites them
- [context/deployment.md](./context/deployment.md): changing where or how the site is published

## Delivery

- **Landing**: pull request, with bypass. Maintainers may push to `master` directly, which suits small corrections;
  everyone else opens a pull request. Landing on `master` publishes the site.
- **History**: linear and rebased, so each commit reads as one change to the site. GitHub does not protect `master`.
- **Required checks**: none enforced by GitHub. The `CI` workflow runs on every pushed branch and pull request. Wait for
  it before landing, because publishing does not.

## Commit messages

Conventional Commits with the scope `winter-docs`, or the section changed, such as `cli-reference`. The type is usually
`docs`.

## Checks

A change passes the verification methods in [context/verification/matrix.md](./context/verification/matrix.md) before it
lands. Those methods follow winter-canon's
[verifiability matrix](https://github.com/c5xlabs/winter-canon/blob/master/verifiability-matrix.md) convention, which
governs how a repository declares them.
