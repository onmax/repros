# NuxtHub D1 Binding Bug Repro

> Imported from `onmax/nuxthub-d1-repro` (deleted on 2026-12-18), branch `main` at `3e6b39a66bdc2c6136266e7a6dd4cd8f07bdd7fa`. Upstream: https://github.com/nuxt-hub/core/issues/692 (fix: https://github.com/nuxt-hub/core/pull/694). Its `with-fix` branch was deleted before the import; the fix is nuxt-hub/core#694.

Repro for [nuxt-hub/core#692](https://github.com/nuxt-hub/core/issues/692). Fix: [PR #694](https://github.com/nuxt-hub/core/pull/694)

## Repro

```bash
git clone --depth 1 --branch repro/nuxthub-692 https://github.com/onmax/repros.git && cd repros/nuxthub-692
pnpm install && NITRO_PRESET=cloudflare-module pnpm build
cat node_modules/.cache/nuxt/.nuxt/hub/db.mjs
```

## Branches

- `main` - shows bug (binding accessed at module load)
- `with-fix` - showed the fix (lazy Proxy); deleted, see [nuxt-hub/core#694](https://github.com/nuxt-hub/core/pull/694)
