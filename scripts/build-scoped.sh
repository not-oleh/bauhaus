#!/bin/sh
# Regenerates skills/bauhaus/base.scoped.css from base.css. Run after every edit to base.css.
set -e
cd "$(dirname "$0")/../skills/bauhaus"
kf_marker='^\/\* ---------- KEYFRAMES ---------- \*\/$'
[ "$(grep -c "$kf_marker" base.css)" = 1 ] || { echo "base.css needs exactly one KEYFRAMES marker" >&2; exit 1; }
{
  echo '/* GENERATED from base.css by scripts/build-scoped.sh. Do not edit by hand.'
  echo '   base.css scoped to .bh, for a new UI inside an existing app: nothing outside .bh changes. */'
  sed -n "/$kf_marker/,\$p" base.css
  echo '@scope (.bh) {'
  sed "/$kf_marker/,\$d" base.css | sed \
    -e 's/:root {/:scope {/' \
    -e 's/^\( *\)body {/\1:scope {/' \
    -e 's/^\( *\)html {/\1:scope {/' \
    -e 's/\[data-theme="dark"\]/:is(:scope[data-theme="dark"], [data-theme="dark"] :scope)/g' \
    -e 's/\[data-grid="on"\]/:is(:scope[data-grid="on"], [data-grid="on"] :scope)/g'
  echo '}'
} > "${1:-base.scoped.css}"
