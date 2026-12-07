#!/bin/sh
set -eu
cd "$(git rev-parse --show-toplevel)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
git archive --format=zip --prefix=nyc-ai-after-hours/ -o "$tmp/source.zip" HEAD
git bundle create "$tmp/source.bundle" HEAD refs/heads/main
git bundle verify "$tmp/source.bundle"
mv "$tmp/source.zip" "$tmp/source.bundle" dist/
date -u '+%Y-%m-%dT%H:%M:%SZ Published source downloads'
git init -q --bare -b main "$tmp/code"
git push -q "$tmp/code" HEAD:refs/heads/main
git -C "$tmp/code" repack -ad
git -C "$tmp/code" update-server-info
mkdir -p dist/code
cp -R "$tmp/code/HEAD" "$tmp/code/info" "$tmp/code/objects" "$tmp/code/refs" dist/code/
