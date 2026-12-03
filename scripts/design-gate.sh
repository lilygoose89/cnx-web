#!/usr/bin/env bash
# Report-only. Exits 1 when a check fails. CI does not block on this.
set -u
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"
fail=0

say() { printf '%s\n' "$1"; }

app="src/styles/app.css"
if [[ ! -f "$app" ]]; then
  say "FAIL missing $app"
  exit 1
fi

python3 - "$app" << 'PY'
import pathlib, sys
text = pathlib.Path(sys.argv[1]).read_text()
start = text.find("/* EDGE-START */")
end = text.find("/* EDGE-END */")
if start < 0 or end < 0 or end < start:
    print("FAIL EDGE-START/EDGE-END block missing in app.css")
    sys.exit(1)
outside = text[:start] + text[end:]
if "var(--edge)" in outside:
    print("FAIL var(--edge) appears outside the EDGE block in app.css")
    sys.exit(1)
print("ok edge block")
import re
bad = []
for name in ("src/styles/app.css", "src/styles/showcase.css"):
    for i, line in enumerate(pathlib.Path(name).read_text().splitlines(), 1):
        if "box-shadow" not in line:
            continue
        code = line.split("/*", 1)[0]
        if "box-shadow" not in code:
            continue
        if "inset" in code:
            bad.append(f"{name}:{i} inset shadow")
            continue
        if re.search(r"box-shadow:\s*(none|var\(--shadow-raised\)|var\(--btn-shadow(?:-hover|-press)?\))\s*;?\s*$", code):
            continue
        bad.append(f"{name}:{i}")
if bad:
    print("FAIL box-shadow must be none or a shadow token")
    print("\n".join(bad))
    sys.exit(1)
print("ok box-shadow")

# A label is 0.75rem. Flag any font-size declared smaller than that.
label_rem = 0.75
size_re = re.compile(r"font-size:\s*([^;]+)")
num_re = re.compile(r"(-?(?:\d+\.?\d*|\.\d+))(px|rem|em)")
small = []
for name in ("src/styles/app.css", "src/styles/showcase.css"):
    for i, line in enumerate(pathlib.Path(name).read_text().splitlines(), 1):
        code = line.split("/*", 1)[0]
        found = size_re.search(code)
        if not found:
            continue
        value = found.group(1).strip()
        if "var(--label-size)" in value:
            continue
        for num, unit in num_re.findall(value):
            n = float(num)
            as_rem = n / 16 if unit == "px" else n
            if as_rem < label_rem:
                small.append(f"{name}:{i} font-size: {value}")
                break
if small:
    print("FAIL font-size under the label token (0.75rem)")
    print("\n".join(small))
    sys.exit(1)
print("ok label size")
PY
if [[ $? -ne 0 ]]; then fail=1; fi

if grep -R -n --include='*.css' -e 'var(--edge)' src/styles | grep -v 'src/styles/app.css'; then
  say "FAIL var(--edge) used outside app.css"
  fail=1
else
  say "ok edge only in app.css"
fi

tokens='--hair|--edge|--heavy|--paper-2|--label-size'
if grep -R -n -E -e "$tokens" src/styles/pole.css src/styles/samples src/pages/sample src/pages/sites; then
  say "FAIL studio token in client or sample CSS"
  fail=1
else
  say "ok client and sample CSS avoid studio tokens"
fi

if grep -R -n "styles/app.css" src/layouts/Document.astro src/layouts/SampleLayout.astro src/pages/sample src/pages/sites src/components/samples; then
  say "FAIL a sample or client shell loads app.css"
  fail=1
else
  say "ok samples do not load app.css"
fi

# Marketing pages: flag inline style= and long <style> blocks. Report only.
if grep -R -n -E 'style=' src/pages/index.astro src/pages/packages.astro src/pages/portfolio src/pages/free.astro src/pages/custom.astro src/pages/contact.astro src/pages/faq.astro src/pages/how-we-build.astro src/pages/privacy.astro src/components --exclude-dir=samples; then
  say "FAIL inline style= on a marketing page or component"
  fail=1
else
  say "ok no new inline styles on the marketing pages"
fi

if grep -R -n 'style=' src/pages/build-tracker.astro >/dev/null; then
  say "NOTE build-tracker still uses inline swatches"
fi

python3 - << 'PY'
import pathlib, re, sys
bad = False
for path in pathlib.Path("src").rglob("*.astro"):
    text = path.read_text()
    for match in re.finditer(r"<style[^>]*>(.*?)</style>", text, re.S):
        lines = match.group(1).strip("\n").splitlines()
        if len(lines) > 10:
            print(f"FAIL {path} style block is {len(lines)} lines")
            bad = True
if bad:
    sys.exit(1)
print("ok page style blocks")
PY
if [[ $? -ne 0 ]]; then fail=1; fi

if [[ -d dist ]]; then
  node scripts/bleed-gate.mjs || fail=1
else
  say "NOTE bleed-gate runs after the build, when dist exists"
fi

if [[ $fail -ne 0 ]]; then
  say "design-gate: reported failures"
  exit 1
fi
say "design-gate: clean"
exit 0
