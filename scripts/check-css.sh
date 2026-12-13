#!/bin/sh
# Fails if any derived or inlined copy of base.css or bauhaus.js has drifted.
cd "$(dirname "$0")/.."
status=0
tmp=$(mktemp)
scripts/build-scoped.sh "$tmp"
cmp -s "$tmp" skills/bauhaus/base.scoped.css || { echo "stale: skills/bauhaus/base.scoped.css (run scripts/build-scoped.sh)"; status=1; }
scripts/build-layered.sh "$tmp"
cmp -s "$tmp" skills/bauhaus/base.layered.css || { echo "stale: skills/bauhaus/base.layered.css (run scripts/build-layered.sh)"; status=1; }
rm -f "$tmp"
python3 - <<'PY' || status=1
import glob, sys
base = open('skills/bauhaus/base.css').read()
base_header = base.splitlines()[0]
js = open('skills/bauhaus/bauhaus.js').read()
js_header = js.splitlines()[0]

stale = []
for f in sorted(glob.glob('examples/**/*.html', recursive=True)):
    t = open(f).read()
    if base_header in t and base not in t:
        stale.append(f'stale CSS: {f} (re-inline skills/bauhaus/base.css)')
    if js_header in t and js not in t:
        stale.append(f'stale JS:  {f} (re-inline skills/bauhaus/bauhaus.js)')
for msg in stale:
    print(msg)
sys.exit(1 if stale else 0)
PY
[ $status = 0 ] && echo "ok: all base.css and bauhaus.js copies match"
exit $status
