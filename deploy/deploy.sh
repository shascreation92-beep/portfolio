#!/usr/bin/env bash
# Puts a new version online. The running site is replaced only after the new one has been
# built, checked and started on a spare port. If it fails after the switch, the old one comes back.
#   sudo /srv/nexven-seo/source/deploy/deploy.sh [branch]
set -euo pipefail

branch="${1:-main}"
root="${SITE_ROOT:-/srv/nexven-seo}"
env_file="${SITE_ENV_FILE:-/etc/nexven-seo.env}"
port="${SITE_PORT:-3100}"
spare_port="${SITE_SPARE_PORT:-3101}"
restart="${SITE_RESTART:-systemctl restart nexven-seo}"
as_site="${SITE_RUN_AS-runuser -u nexven --}"

say() { printf '\n== %s\n' "$1"; }

answers() {
  for _ in $(seq 1 30); do
    curl -fsS -o /dev/null --max-time 5 "http://127.0.0.1:$1/" 2>/dev/null && return 0
    sleep 1
  done
  return 1
}

point_to() {
  ln -sfn "$1" "$root/next-link"
  mv -T "$root/next-link" "$root/current"
}

exec 9>"$root/deploy.lock"
flock -n 9 || { echo "Another deploy is running."; exit 1; }

say "Getting $branch"
git -C "$root/source" fetch --quiet origin "$branch"
commit="$(git -C "$root/source" rev-parse --short FETCH_HEAD)"
release="$root/releases/$(date +%Y%m%d-%H%M%S)-$commit"
mkdir -p "$release"
git -C "$root/source" archive FETCH_HEAD | tar -x -C "$release"

switched=no
trial=""
cleanup() {
  [ -n "$trial" ] && kill "$trial" 2>/dev/null || true
  [ "$switched" = no ] && rm -rf "$release"
  return 0
}
trap cleanup EXIT

set -a
# shellcheck disable=SC1090
. "$env_file"
set +a

cd "$release"
say "Building $commit. The live site is not touched yet"
npm ci --include=dev --no-audit --no-fund
npm run launch-check
npm run build
[ -z "$as_site" ] || chown -R nexven: "$release"

say "Checking the lead folder and the mail server"
$as_site node scripts/check-server.mjs

say "Trying the new version on port $spare_port"
$as_site node node_modules/next/dist/bin/next start -H 127.0.0.1 -p "$spare_port" &
trial=$!
answers "$spare_port" || { echo "The new version does not start. The live site is unchanged."; exit 1; }
say "Preparing the pictures"
$as_site node scripts/warm-images.mjs "http://127.0.0.1:$spare_port" || echo "Some pictures were not prepared. The site makes them on the first visit."
kill "$trial"; wait "$trial" 2>/dev/null || true; trial=""

previous="$(readlink "$root/current" 2>/dev/null || true)"
say "Switching to $commit"
point_to "$release"
switched=yes
if ! { $restart && answers "$port"; }; then
  if [ -n "$previous" ]; then
    echo "The new version failed. Going back to the last one."
    point_to "$previous"
    $restart
    answers "$port" && echo "The old version is online again."
  fi
  exit 1
fi

# Keep the three newest versions.
find "$root/releases" -mindepth 1 -maxdepth 1 -type d | sort -r | tail -n +4 | while read -r old; do
  [ "$old" = "$(readlink "$root/current")" ] || rm -rf "$old"
done
say "Online: $commit"
