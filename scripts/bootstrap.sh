#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
for tool in node pnpm cargo uv; do
  command -v "$tool" >/dev/null || { echo "Missing $tool. See README.md." >&2; exit 1; }
done
node scripts/check-structure.mjs
pnpm install --frozen-lockfile
cargo fetch --locked
uv sync --locked --all-packages
node scripts/sync-branding.mjs
printf '%s
' 'NADORYA foundation is ready. Follow README.md to run and verify it.'
