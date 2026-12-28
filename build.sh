#!/usr/bin/env bash
# dist/shop, dist/seller, dist/partner banata hai: har site apne URL ke "/" par khulti hai
set -e; cd "$(dirname "$0")"
S=https://sonukidukaan.pages.dev; V=https://seller.sonukidukaan.pages.dev; P=https://partner.sonukidukaan.pages.dev
rm -rf dist; for d in shop seller partner; do mkdir -p dist/$d; cp -r assets dist/$d/; done
cp index.html info.html dist/shop/; cp seller.html dist/seller/index.html; cp delivery.html dist/partner/index.html
r() { printf '%s %s 302\n%s.html %s 302\n' "$1" "$2" "$1" "$2"; }
{ r /seller $V/; r /delivery $P/; } > dist/shop/_redirects
{ r /index $S/; r /info $S/info; r /delivery $P/; r /seller /; } > dist/seller/_redirects
{ r /index $S/; r /info $S/info; r /seller $V/; r /delivery /; } > dist/partner/_redirects
