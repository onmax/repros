# ui-sdk: Dialog and Drawer content loses its Tab trap and Escape handling when `#render` gives it another `data-slot`

A Vue `DialogContent` or `DrawerContent` renders its own element through the `#render` slot, binds the part's props with `v-bind="props"`, and sets `data-slot="sheet-content"` after them, the way a shadcn-style component names its parts.
With focus on the last control, Tab leaves the modal popup instead of wrapping to the first control.
Escape still closes the popup, but only through the document-level fallback: the popup's ancestors, such as a page-level Escape shortcut, hear the key first and see it unhandled.

With ui-sdk's own `data-slot` (`dialog-content`, `drawer-content`), both work.

Tested on Linux with Node 24.21.0, pnpm 12.18.0 and Playwright 1.63.0 Chromium (headless shell build 1243).
The lockfile pins `@ui-sdk/vue` and `@ui-sdk/core` 0.1.0-beta.19 (the newest release, unpatched), Vue 3.5.46, `@vitejs/plugin-vue` 6.0.11 and Vite 8.3.8.
The page runs as a production build (`vite build`, then `vite preview` on port 5392).

```sh
git clone --single-branch --branch repro/ui-sdk-dialog-render-data-slot https://github.com/onmax/repros.git
cd repros/ui-sdk-dialog-render-data-slot
bash verify.sh
```

`verify.sh` installs from the lockfile, downloads the Playwright Chromium it needs, builds, serves, drives Chromium, stops the server and checks the port is free.
It exits 0 when the controls pass and the bug reproduces:

```text
control: Open Dialog
  expected {"slot":"dialog-content","tab":"First (in popup)","bodySawEscape":"handled","openAfterEscape":false}
  actual   {"slot":"dialog-content","tab":"First (in popup)","bodySawEscape":"handled","openAfterEscape":false}
repro  : Open Dialog with own data-slot
  expected {"slot":"sheet-content","tab":"First (in popup)","bodySawEscape":"handled","openAfterEscape":false}
  actual   {"slot":"sheet-content","tab":"<body> (outside popup)","bodySawEscape":"unhandled","openAfterEscape":false}
control: Open Drawer
  expected {"slot":"drawer-content","tab":"First (in popup)","bodySawEscape":"handled","openAfterEscape":false}
  actual   {"slot":"drawer-content","tab":"First (in popup)","bodySawEscape":"handled","openAfterEscape":false}
repro  : Open Drawer with own data-slot
  expected {"slot":"sheet-content","tab":"First (in popup)","bodySawEscape":"handled","openAfterEscape":false}
  actual   {"slot":"sheet-content","tab":"<body> (outside popup)","bodySawEscape":"unhandled","openAfterEscape":false}
VERIFIED: the bug reproduces and the controls pass
```

`tab` names the focused element after one Tab from the last control. Where focus lands outside the popup varies between `<body>` and a trigger on the page; the verifier checks only that it is outside.
`bodySawEscape` is what a `keydown` listener on `<body>` saw: `handled` when the popup had already called `preventDefault()`, `unhandled` when it had not.
`openAfterEscape` is whether the popup is still open 500 ms after Escape.

## Cause

Dialog and Drawer content pass their keys to the popup only when `ownsEvent(el, event, ownContent)` is true ([dialog-parts.ts#L181](https://github.com/vercel-labs/ui/blob/f3c85ae33c56eb811dfc9412a2f435cef6b1efd6/packages/core/src/components/dialog/dialog-parts.ts#L181), [drawer.ts#L525](https://github.com/vercel-labs/ui/blob/f3c85ae33c56eb811dfc9412a2f435cef6b1efd6/packages/core/src/components/drawer/drawer.ts#L525)).
`ownsEvent` checks `event.target.closest(same) === el` ([popup-elements.ts#L43-L49](https://github.com/vercel-labs/ui/blob/f3c85ae33c56eb811dfc9412a2f435cef6b1efd6/packages/core/src/foundation/popups/popup-elements.ts#L43-L49)), and `ownContent` is a fixed list of three slot names ([dialog-api.ts#L69-L73](https://github.com/vercel-labs/ui/blob/f3c85ae33c56eb811dfc9412a2f435cef6b1efd6/packages/core/src/components/dialog/dialog-api.ts#L69-L73)).
An element with `data-slot="sheet-content"` matches none of them, so `closest()` returns `null` and the content never calls the popup's `keydown`, which holds the Tab trap and the early Escape ([popup.ts#L1522-L1527](https://github.com/vercel-labs/ui/blob/f3c85ae33c56eb811dfc9412a2f435cef6b1efd6/packages/core/src/foundation/popups/popup.ts#L1522-L1527)).
Escape then reaches the document listener in `layers.ts` ([#L372](https://github.com/vercel-labs/ui/blob/f3c85ae33c56eb811dfc9412a2f435cef6b1efd6/packages/core/src/foundation/platform/layers.ts#L372)), which closes the topmost layer.

The links point at vercel-labs/ui `main` on 2026-11-28. `ownsEvent` and `ownContent` are the same there as at the `@ui-sdk/core@0.1.0-beta.19` tag.

## Fixture

`src/App.vue` holds four popups. Each content has an input and a button, so Tab has a first control to wrap to.
The two repro popups differ from their controls only in the `#render` element that sets `data-slot="sheet-content"` after `v-bind="props"`.
In a Vue template a later attribute wins over the same key from `v-bind`, so the author's `data-slot` reaches the DOM.
