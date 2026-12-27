#!/usr/bin/env python3
import re, glob, sys, json
from pathlib import Path
base = Path(__file__).resolve().parent / "sources"

def norm(s):
    s = (s.replace("\u2019", "'").replace("\u2018", "'")
          .replace("\u201c", '"').replace("\u201d", '"')
          .replace("\u2026", "...").replace("\u00a0", " ")
          .replace("\u2014", "-").replace("\u2013", "-"))
    return re.sub(r"\s+", " ", s).strip().lower()

src = {}
for f in glob.glob(str(base / "**/*"), recursive=True):
    p = Path(f)
    if p.is_dir():
        continue
    t = p.read_text(errors="replace")
    if p.suffix == ".jsonl":
        for line in t.splitlines():
            if not line.strip():
                continue
            obj = json.loads(line)
            u = (obj.get("url") or "").rstrip("/")
            src.setdefault(u, "")
            src[u] += " " + norm(obj.get("text") or "")
        continue
    m = re.search(r"URL: (\S+)", t)
    if not m:
        continue
    u = m.group(1).rstrip("/")
    src.setdefault(u, "")
    src[u] += " " + norm(t)
    # also index VIDEO:/ALT:/CANONICAL: urls on the same body
    for extra in re.findall(r"(?:VIDEO|ALT|CANONICAL|ALSO): (\S+)", t):
        eu = extra.rstrip("/")
        src.setdefault(eu, "")
        src[eu] += " " + norm(t)

ev = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).parent / "evidence.md").read_text()
bad = 0
n = 0
for line in ev.splitlines():
    m = re.match(r"- ([OBV]\d+)", line)
    if not m:
        continue
    for seg in line.split(" | "):
        um = re.search(r"(https://\S+)", seg)
        if not um:
            continue
        u = um.group(1).rstrip("/").rstrip(")")
        for q in re.findall(r'"([^"]+)"', seg):
            n += 1
            if u not in src:
                print("NOSRC", m.group(1), u)
                bad += 1
                continue
            if norm(q) not in src[u]:
                print("MISS", m.group(1), u, q)
                bad += 1
print(f"{n} quotes checked, {bad} failures")
sys.exit(1 if bad else 0)
