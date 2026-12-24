#!/bin/bash
# Builds hyperseven-office-mcp.mcpb from the launcher and writes its SHA-256 into server.json.
set -euo pipefail
cd "$(dirname "$0")"
B=$(mktemp -d); mkdir "$B/server"
cp mcpb/manifest.json LICENSE "$B/"
cp plugins/hyperseven-office/scripts/launch.mjs "$B/server/"
cp plugins/hyperseven-office/.claude-plugin/icon.png "$B/icon.png"
npx -y @anthropic-ai/mcpb@2.1.2 validate "$B/manifest.json"
npx -y @anthropic-ai/mcpb@2.1.2 pack "$B" "$PWD/hyperseven-office-mcp.mcpb"
SUM=$(shasum -a 256 hyperseven-office-mcp.mcpb | cut -d' ' -f1)
node -e 'const f=require("fs");const s=JSON.parse(f.readFileSync("server.json"));s.packages[0].fileSha256=process.argv[1];f.writeFileSync("server.json",JSON.stringify(s,null,2)+"\n")' "$SUM"
echo "$SUM"
