# x509-edge-repro

> Imported from `onmax/x509-edge-repro` (deleted on 2026-12-18), branch `fix` at `aedc45b9f2a59b27990f4ce16389ce8b172c243f`. Upstream: https://github.com/PeculiarVentures/x509/issues/116. Its other branches live beside this directory: `main` → `../peculiar-x509-116/`. Generated output (`dist`) was not imported.

Minimal reproduction for [@peculiar/x509 edge runtime issue](https://github.com/PeculiarVentures/x509/issues/116).

## Branches

- **`peculiar-x509-116/`**: fails with `tsyringe requires a reflect polyfill`
- **`peculiar-x509-116-fix/`**: deploys successfully using pnpm patch

## Reproduce

```bash
pnpm install
pnpm deploy
```
