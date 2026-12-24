"""Starts the plugin's launcher and asks it for its tools. Usage: python3 launch.py [status]
With "status" it expects the fallback that only says what to install.
With "short" it starts node by its full path and passes a PATH without node, as some clients do."""
import json, os, shutil, subprocess, sys, threading
from pathlib import Path

js = Path(__file__).resolve().parent.parent / "plugins/hyperseven-office/scripts/launch.mjs"
env = dict(os.environ, PATH="/usr/bin:/bin") if "short" in sys.argv else None
p = subprocess.Popen([shutil.which("node"), str(js)], env=env, stdin=subprocess.PIPE, stdout=subprocess.PIPE, encoding="utf-8")
threading.Timer(120, p.kill).start()


def ask(i, method, **params):
    p.stdin.write(json.dumps(dict(jsonrpc="2.0", id=i, method=method, params=params)) + "\n"); p.stdin.flush()
    while True:
        line = p.stdout.readline()
        assert line, "the server ended without an answer"
        m = json.loads(line)
        if m.get("id") == i:
            return m["result"]


info = ask(1, "initialize", protocolVersion="2025-06-18", capabilities={}, clientInfo=dict(name="test", version="0"))
p.stdin.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n'); p.stdin.flush()
tools = [t["name"] for t in ask(2, "tools/list")["tools"]]
print(info["serverInfo"], tools)
if "status" in sys.argv:
    assert tools == ["installation_status"]
    print(ask(3, "tools/call", name="installation_status", arguments={})["content"][0]["text"])
else:
    assert "office_apply" in tools and "office_diff" in tools, tools
p.stdin.close(); p.kill(); print("ok"); sys.stdout.flush()
os._exit(0)
