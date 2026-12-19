#!/usr/bin/env bash
# Publishes the site to GitHub Pages (https://mohammad654.github.io/hajaro/).
#
# Usage: commit your changes on main, then run: bash deploy-hajaro.sh
#
# It publishes exactly what is committed on main and never commits for you.

set -euo pipefail
cd "$(dirname "$0")"

LIVE_URL="https://mohammad654.github.io/hajaro/"
OUTPUT="dist/hajaro/browser"

fail() {
  echo "Stopped: $1" >&2
  exit 1
}

echo "==> 1/5 Checking the repository"
[ "$(git branch --show-current)" = "main" ] || fail "switch to main first (git switch main)."
[ -z "$(git status --porcelain)" ] || fail "there are uncommitted changes. Commit or stash them first."
[ -d node_modules ] || npm ci

echo "==> 2/5 Checking and building"
npm run verify
npm run build:pages

echo "==> 3/5 Pushing main"
git push origin main

echo "==> 4/5 Publishing to the gh-pages branch"
# --no-notfound keeps our own 404.html; without it the deployer replaces it with the home page.
npx ng deploy --no-build --no-notfound --dir="$OUTPUT" --message="Deploy $(git rev-parse --short HEAD)"

echo "==> 5/5 Waiting until the new version is live"
# The name of the main script changes with every change to the code.
VERSION="$(basename "$OUTPUT"/main-*.js)"
for _ in $(seq 1 40); do
  page="$(curl -fsS "$LIVE_URL?check=$RANDOM" 2>/dev/null || true)"
  if [[ "$page" == *"$VERSION"* ]]; then
    echo "Live: $LIVE_URL"
    exit 0
  fi
  sleep 15
done
fail "published, but $LIVE_URL still shows the old version after 10 minutes. Check the Actions tab on GitHub."
