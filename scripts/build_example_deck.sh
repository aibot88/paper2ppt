#!/usr/bin/env bash
set -euo pipefail

SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
EXAMPLE_DIR="$SKILL_DIR/assets/example-boosting-resource-leak-7slides"
BUILD_DIR="$EXAMPLE_DIR/build"

NODE_BIN="${NODE_BIN:-/Users/aibot/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node}"
NODE_MODULES_TARGET="${NODE_MODULES_TARGET:-/Users/aibot/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules}"

if [[ ! -x "$NODE_BIN" ]]; then
  NODE_BIN="$(command -v node)"
fi

if [[ -z "${NODE_BIN:-}" || ! -x "$NODE_BIN" ]]; then
  echo "node not found"
  exit 1
fi

ln -sfn "$NODE_MODULES_TARGET" "$BUILD_DIR/node_modules"
"$NODE_BIN" "$BUILD_DIR/build_deck.mjs"
