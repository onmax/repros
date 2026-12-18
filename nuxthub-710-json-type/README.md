# NuxtHub JSON $type<> lost in generated schema

> Imported from `onmax/nuxthub-710-repro` (deleted on 2026-12-18), branch `main` at `9a0bc012fdd71545a21fc6cd4e4a8b11e50c0905`. Upstream: https://github.com/nuxt-hub/core/issues/710 (fix: https://github.com/nuxt-hub/core/pull/723). A separate, smaller repro of the same issue with a patched control lives on the `repro/nuxthub-710` branch.

`nuxt db generate` copies `server/db/schema.ts` into the generated `hub:db:schema` without the `$type<...>()` generic on JSON columns, so `projects.styles` is typed as `any` instead of `Style[]`.

```bash
pnpm install
pnpm db:generate
```

Open `server/api/test.ts` or `server/api/debug.ts` in an editor and hover `styles`, or compare `server/db/schema.ts` with the generated `schema.mjs` under `.nuxt/`.
