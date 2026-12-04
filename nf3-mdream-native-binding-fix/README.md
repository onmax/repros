# nf3: `mdream` in `NodeNativePackages` (fixed control)

The same app and verifier as [`../nf3-mdream-native-binding`](../nf3-mdream-native-binding), with `mdream` added to nf3's `NodeNativePackages`.

Nitro ships nf3's list inside its own `dist`, so the patch in `patches/` adds `mdream` to that copy of the list. It changes nothing else.

## Verify

```sh
pnpm install
pnpm verify
```

```
traced into .output/server/node_modules: [ 'mdream/package.json', '@mdream/rust-linux-x64-gnu/package.json' ]
GET / -> 200
"# Hello\n\nfrom mdream"
PASS: the Node build converts HTML to Markdown
```
