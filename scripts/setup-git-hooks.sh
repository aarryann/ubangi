#!/bin/sh
set -eu

repo_root=$(git rev-parse --show-toplevel 2>/dev/null) || exit 0
cd "$repo_root"

desired_hooks_path=.githooks
current_hooks_path=$(git config --local --get core.hooksPath || true)
if [ -n "$current_hooks_path" ] && [ "$current_hooks_path" != "$desired_hooks_path" ]; then
  echo "Ubangi hooks not installed: core.hooksPath is already set to '$current_hooks_path'." >&2
  echo "Resolve that hook setup manually, then run pnpm run hooks:install." >&2
  exit 0
fi

if [ ! -x "$desired_hooks_path/pre-commit" ] || [ ! -x "$desired_hooks_path/pre-push" ]; then
  echo "Ubangi hook files are missing or not executable." >&2
  exit 1
fi

git config --local core.hooksPath "$desired_hooks_path"
echo "Ubangi Git hooks configured at $desired_hooks_path."
