# `nanocell-integrations`

Official lightweight SDKs, runtime helpers, and third-party framework adapters built on [`@nanocell/core`](https://github.com/nanocell-labs/nanocell).

## Packages

| Package | Description |
| --- | --- |
| [`@nanocell/harness-runtime`](./packages/harness-runtime) | Framework-agnostic 3-layer mount layout, host-path symlink mirroring, policy views, interactive access grants, and multi-session cell lifecycle management |
| [`@nanocell/ai-sdk`](./packages/ai-sdk) | Sandbox adapters for Vercel AI SDK (`@ai-sdk/tool-bash`, `@ai-sdk/harness`) and `bash-tool` |

## Development

```sh
pnpm install
pnpm build
pnpm typecheck
pnpm test
```

## Releasing Packages

Each package in `packages/*` is versioned and published independently using [Changesets](https://github.com/changesets/changesets):

```sh
# 1. Record a changeset for one or more packages
pnpm changeset

# 2. Bump versions & update per-package CHANGELOG.md
pnpm version-packages
git add -A && git commit -m "chore: version packages"

# 3. Create per-package tags (e.g. @nanocell/ai-sdk@0.3.2) and push
pnpm tag-packages
git push origin main --follow-tags
```

Pushing a `@nanocell/<pkg>@<version>` tag triggers `.github/workflows/release.yml` to build, test, publish that package to npm, and create a GitHub Release.

## License

[MIT](./LICENSE)
