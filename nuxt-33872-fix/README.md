# Nuxt Error Overlay Clipboard Fix

> Imported from `onmax/clipboard-repro` (deleted on 2026-12-18), branch `fix/nuxt-patch` at `bd1d7244dfee3322958f5e138413c4d3b0438cc9`. Upstream: https://github.com/nuxt/nuxt/issues/33872 (fix: https://github.com/nuxt/nuxt/pull/33873). Its other branches live beside this directory: `main` → `../nuxt-33872/`.

Fix for the copy button in Nuxt's error overlay failing because `navigator.clipboard` is undefined inside the `data:` URL iframe.

## Solution

Uses postMessage bridge to delegate clipboard operations to parent window (which has secure context).

```bash
pnpm install
pnpm dev
```

Visit http://localhost:3000 → error overlay appears → click copy button → works!

## Patch

See `patches/@nuxt__nitro-server.patch` - adds ~15 lines to:
1. Override `copyErrorMessage` in iframe to send postMessage
2. Register clipboard handler in parent before host check
