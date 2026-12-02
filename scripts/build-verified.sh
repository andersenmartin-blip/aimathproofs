#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ "${SITES_ENV_READY:-}" != "1" ]]; then
  exec "${script_dir}/sites-env.sh" -- "$0" "$@"
fi

command -v timeout >/dev/null || {
  echo "build-verified.sh requires GNU timeout." >&2
  exit 69
}

vinext="${SITES_PROJECT_ROOT}/node_modules/.bin/vinext"
if [[ ! -x "${vinext}" ]]; then
  echo "vinext is unavailable. Run npm run install:ci and wait for it to finish before building." >&2
  exit 69
fi

if [[ -z "${NEXT_PUBLIC_GIT_COMMIT:-}" ]]; then
  NEXT_PUBLIC_GIT_COMMIT="$(git -C "${SITES_PROJECT_ROOT}" rev-parse --short HEAD 2>/dev/null || echo unknown)"
fi
if [[ -z "${NEXT_PUBLIC_BUILD_TIME:-}" ]]; then
  NEXT_PUBLIC_BUILD_TIME="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
fi
export NEXT_PUBLIC_GIT_COMMIT NEXT_PUBLIC_BUILD_TIME

echo "Running bounded vinext build..."
timeout \
  --signal=TERM \
  --kill-after="${SITES_BUILD_KILL_AFTER:-10s}" \
  "${SITES_BUILD_TIMEOUT:-3m}" \
  "${vinext}" build

"${script_dir}/validate-artifact.sh"
