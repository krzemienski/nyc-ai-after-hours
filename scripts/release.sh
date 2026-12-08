#!/bin/sh
set -eu
cd "$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"

# Use an explicit public-source manifest, not the checkout's history or ignored
# workspace files. This also works in static builders without a .git directory.
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' 0
trap 'exit 1' HUP INT TERM
mkdir "$tmp/source"
while IFS= read -r file || [ -n "$file" ]; do
    case "$file" in
        ''|'#'*) continue ;;
        /*|../*|*/../*|*/..|..)
            echo "Invalid public source path: $file" >&2
            exit 1 ;;
    esac
    if [ ! -f "$file" ] || [ -L "$file" ]; then
        echo "Missing or unsafe public source file: $file" >&2
        exit 1
    fi
    mkdir -p "$tmp/source/$(dirname -- "$file")"
    cp "$file" "$tmp/source/$file"
done < scripts/source-files.txt

git init -q --initial-branch=main "$tmp/source"
git -C "$tmp/source" add --force .
git -C "$tmp/source" -c user.name="NYC AI After Hours" \
    -c user.email="source@example.invalid" -c commit.gpgsign=false \
    -c core.hooksPath=/dev/null commit -qm "Public source snapshot"
git -C "$tmp/source" archive --format=zip --prefix=nyc-ai-after-hours/ \
    -o "$tmp/source.zip" HEAD
git -C "$tmp/source" bundle create "$tmp/source.bundle" HEAD refs/heads/main
git -C "$tmp/source" bundle verify "$tmp/source.bundle"

# Keep the existing optional dumb-HTTP clone endpoint in sync as well.
git clone -q --bare "$tmp/source" "$tmp/code"
git -C "$tmp/code" config --unset remote.origin.url
git -C "$tmp/code" repack -ad
git -C "$tmp/code" update-server-info
mkdir "$tmp/public-code"
cp -R "$tmp/code/HEAD" "$tmp/code/info" "$tmp/code/objects" "$tmp/code/refs" "$tmp/public-code/"
mv "$tmp/source.zip" "$tmp/source.bundle" dist/
rm -rf dist/code
mv "$tmp/public-code" dist/code
date -u '+%Y-%m-%dT%H:%M:%SZ Built source downloads'
