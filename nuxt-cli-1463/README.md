# Nuxt 5 CLI TUI import-guard reproduction

> Imported from `onmax/nuxt-cli-tui-nuxt5-impound-repro` (deleted on 2026-12-18), branch `main` at `0b3e06e7d5d54b28c907346b9684b43896244d5e`. Upstream: https://github.com/nuxt/cli/pull/1463.

Minimal repro for [nuxt/cli#1463](https://github.com/nuxt/cli/pull/1463) with
Nuxt 5 nightly. Requires Node 24 and pnpm.

## Reproduce

```sh
pnpm install
pnpm dev
```

Nuxt's `impound` plugin rejects the CLI module:

```text
[plugin impound]
This module cannot be imported in server runtime.
@nuxt/cli/runtime/dev-request-context.mjs
```

## Control

```sh
pnpm dev:plain
```

The same app serves over HTTP with the TUI disabled.
