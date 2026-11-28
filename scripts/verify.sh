#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

printf '\n== TypeScript ==\n'
npm run typecheck

printf '\n== Unit tests ==\n'
npm test

printf '\n== Lint ==\n'
npm run lint

printf '\n== Catalog integrity ==\n'
node scripts/check-catalog.cjs
