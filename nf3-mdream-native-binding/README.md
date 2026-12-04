# nf3: a Nitro Node build cannot load `mdream`'s native binding

Fix: unjs/nf3#84.

A Nitro app that imports `mdream` builds for Node without errors, and the built server stops at startup with `Cannot find native binding`.

## Environment

- `nitro` 3.0.261103-rc (bundles `nf3` 0.4.x), `mdream` 2.2.1, rolldown 1.4.0
- Node 24.21, Linux x64, pnpm 12

## Verify

```sh
pnpm install
pnpm verify
```

`verify.mjs` builds the app with the `node-server` preset, copies `.output` to a folder with no `node_modules` above it, starts the server there and requests `/`. It exits 1 when the response is not the converted Markdown.

```
traced into .output/server/node_modules: nothing
the server stopped before it answered
Error: Cannot find native binding. npm has a bug related to optional dependencies (https://github.com/npm/cli/issues/4828). Please try `npm i` again after removing both package-lock.json and node_modules directory.
FAIL: the Node build cannot load mdream's native binding
```

Expected: `GET / -> 200` with the body `# Hello\n\nfrom mdream`.

## Why each part is here

- `preset: "node-server"`: on Cloudflare Workers `mdream` resolves to its WASM build through the `workerd` export condition, so only a Node build loads the native binding.
- The copy of `.output`: with a flat `node_modules` (npm), a server started inside the project finds the binding in the project's `node_modules` by accident. A deployed `.output` has nothing above it.

## Cause

`mdream`'s Node entry loads a napi-rs binding from an optional platform package, here `@mdream/rust-linux-x64-gnu`, with `require()`. `mdream` is not in nf3's `NodeNativePackages`, so Nitro bundles it into `.output/server/_libs/mdream.mjs` and copies nothing to `.output/server/node_modules`. The bundled loader then has no package to require.

Setting `traceDeps: ["mdream"]` in `nitro.config.ts` works around it.

## Fixed control

[`../nf3-mdream-native-binding-fix`](../nf3-mdream-native-binding-fix) runs the same app and verifier with `mdream` added to the list, and passes.
