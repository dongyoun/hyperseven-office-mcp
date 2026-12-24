"""Runs the commands in AGENTS.md as they are written. Usage: python3 guide.py <empty folder> [app]
Without "app" it skips the block that needs the desktop app and checks that the page commands say so."""
import os, re, subprocess, sys
from pathlib import Path

here = Path(__file__).resolve().parent.parent
work, app = Path(sys.argv[1]), "app" in sys.argv[2:]
work.mkdir(parents=True, exist_ok=True)
text = (here / "AGENTS.md").read_text(encoding="utf-8")
blocks = re.findall(r"```(\w+)\n(.*?)```", text, re.S)
saved = [b for k, b in blocks if k == "json" and b.lstrip().startswith("[")]
assert len(saved) == 3, len(saved)
(work / "content.json").write_text(saved[0], encoding="utf-8")
(work / "cells.json").write_text(saved[2], encoding="utf-8")
lines = [l for k, b in blocks if k == "bash" for l in b.splitlines() if l.startswith("npx ")]
SHELL = ["powershell", "-NoProfile", "-Command"] if os.name == "nt" else ["bash", "-c"]
NEEDS_APP = (" image ", "filled.pdf")


def run(line):
    p = subprocess.run(SHELL + [line + ("; exit $LASTEXITCODE" if os.name == "nt" else "")], cwd=work, capture_output=True, encoding="utf-8", errors="replace")
    out = p.stdout + p.stderr
    print("$ " + line + "\n" + out[:900] + "[exit %d]\n" % p.returncode, flush=True)
    return p.returncode, out


sys.stdout.reconfigure(encoding="utf-8")
for line in lines:
    code, out = run(line)
    if any(s in line for s in NEEDS_APP) and not app:
        assert code != 0 and ("HyperSeven Office" in out or " read filled.pdf" in line), "a page command without the app should fail and name the app"
        continue
    assert code == 0, line
    if " outline form.hwp" in line:
        table = re.search(r"t\d+\.\d+\.\d+", out).group(0)
        (work / "edits.json").write_text(saved[1].replace("TABLE", table), encoding="utf-8")
    if " read filled.hwp" in line:
        assert "Jane Doe" in out and "Monday" in out and "Friday" not in out, "the edit is missing"
    if "budget.xlsx --sheet" in line:
        assert "1290" in out.replace(",", ""), "the sum is missing"
print("ran", len(lines), "commands")
