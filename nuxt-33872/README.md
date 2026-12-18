# Nuxt Error Overlay Clipboard Bug Reproduction

> Imported from `onmax/clipboard-repro` (deleted on 2026-12-18), branch `main` at `2ce9cfb4cf31d8a2ea468d91d0bd3b1807f1ae64`. Upstream: https://github.com/nuxt/nuxt/issues/33872 (fix: https://github.com/nuxt/nuxt/pull/33873). Its other branches live beside this directory: `fix/nuxt-patch` → `../nuxt-33872-fix/`.

The copy button in Nuxt's error overlay fails because `navigator.clipboard` is undefined inside the `data:` URL iframe (opaque origin = not a secure context).

## Reproduce

```bash
pnpm install
pnpm dev
```

Visit http://localhost:3000 → error overlay appears → click copy button → check console for error.

## Root Cause

Nuxt's error overlay renders youch's error page inside a `data:` URL iframe. The `data:` URL has an opaque origin which is not considered a secure context, so `navigator.clipboard` is undefined.

## Fix

See `../nuxt-33872-fix/` for a pnpm patch that fixes this via postMessage bridge.
