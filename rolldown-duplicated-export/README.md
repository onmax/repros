# rolldown: a chunk is written with two exports of the same name

With `output.minifyInternalExports: false`, rolldown 1.5.1 writes the chunk for `src/shared.js` as `export { list, whole as list }` and the build stops on `[PARSE_ERROR] Duplicated export 'list'`.

```sh
git clone --branch repro/rolldown-duplicated-export https://github.com/onmax/repros.git
cd repros/rolldown-duplicated-export
pnpm install
pnpm verify
```

`pnpm verify` exits 0 when the bug is there and prints:

```text
rolldown 1.5.1
src, minifyInternalExports: false
  expected: a chunk whose exports have different names
  actual:   [PARSE_ERROR] Duplicated export 'list': export { list, whole as list }
src, minifyInternalExports: true      built: export { list as items, whole as list }
control (whole renamed to all), false built: export { all as list, list as list$1 }
```

## What is needed

- `src/shared.js` exports a local called `list` as `items`, and another local as `list`.
- `src/main.js` loads it with `import()` and reads only `.list` in `then`, so the chunk keeps that one export name.
- `src/user.js`, in another chunk, imports `items`. With `minifyInternalExports: false` the chunk exports it under the local's name, `list`, which is taken.
- The name of the other local matters. `control/` is the same code with `whole` renamed to `all`, and it builds: the second `list` becomes `list$1`.

Seen with rolldown 1.3.4 and 1.5.1 on Node 24.21.0, Linux x64.
