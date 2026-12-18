# x509-edge-repro

> Imported from `onmax/x509-edge-repro` (deleted on 2026-12-18), branch `main` at `1650ddda243a1016fc0f450354b0fb127c76c352`. Upstream: https://github.com/PeculiarVentures/x509/issues/116. Its other branches live beside this directory: `fix` → `../peculiar-x509-116-fix/`.

Minimal reproduction for [@peculiar/x509 edge runtime issue](https://github.com/PeculiarVentures/x509/issues/116).

## Branches

- **`peculiar-x509-116/`**: fails with `tsyringe requires a reflect polyfill`
- **`peculiar-x509-116-fix/`**: deploys successfully using pnpm patch

## Reproduce

```bash
pnpm install
pnpm deploy
```
