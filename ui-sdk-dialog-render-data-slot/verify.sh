#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
pnpm install --frozen-lockfile --ignore-scripts --store-dir .store
pnpm exec playwright install chromium
node verify.mjs
