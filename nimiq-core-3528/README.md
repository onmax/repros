# Nimiq web client network buffer panic (repro)

> Imported from `onmax/network-buffer-repro` (deleted on 2026-12-18), branch `main` at `b1e1dda4e7b1af92b7408e2c9e710b7fc8cc73c0`. Upstream: https://github.com/nimiq/core-rs-albatross/pull/3528. Its other branches live beside this directory: `fix/wasm-patch` → `../nimiq-core-3528-fix/`, `test/version-2.1.1` → `../nimiq-core-3528-v2.1.1/`.

Minimal Vite project demonstrating the `mpsc bounded channel requires buffer > 0` panic in `@nimiq/core@2.2.0` and verifying the fix.

## The Bug

When the web client from `@nimiq/core@2.2.0` starts without explicitly setting `network_buffer_size`, the worker panics:

```
2025-11-06T19:16:25.994000000Z ERROR panic | thread '<unnamed>' panicked at 'mpsc bounded channel requires buffer > 0': network-libp2p/src/network.rs:328
```

Root cause: `ClientConfiguration.build()` doesn't set `network_buffer_size`, defaulting to `0` in `network-libp2p`.

**This is a regression in v2.2.0** — v2.1.1 works without this panic.

## Branches

- **`main`**: Uses `@nimiq/core@2.2.0` from npm → Shows the panic ❌
- **`fix/wasm-patch`**: Uses patched WASM from core-rs → Panic fixed, client connects ✓
- **`test/version-2.1.1`**: Uses `@nimiq/core@2.1.1` from npm → Works without panic ✓

## Testing the Bug (main branch)

```bash
cd nimiq-core-3528
pnpm install
pnpm dev
```

Open http://localhost:5173, click "Connect to Nimiq", check console → **panic occurs** ❌

## Testing the Fix (fix/wasm-patch branch)

```bash
cd nimiq-core-3528-fix
pnpm install
pnpm dev
```

Open http://localhost:5173, click "Connect to Nimiq", check console → **no panic, client connects** ✓

## Testing Previous Version (test/version-2.1.1 branch)

```bash
cd nimiq-core-3528-v2.1.1
pnpm install
pnpm dev
```

Open http://localhost:5173, click "Connect to Nimiq", check console → **no panic, confirms regression in 2.2.0** ✓

## The Fix

Applied in `core-rs-albatross/web-client/src/client/lib.rs`:

```rust
config.network.network_buffer_size = NetworkSettings::default_network_buffer_size();
```

Ensures bounded channel buffer is 1024 (non-zero) instead of 0.
