// Finds the HyperSeven Office app on this computer and starts the MCP server that is built into it.
// It downloads nothing and sends nothing. If the app is missing, it answers with one tool that says where to get it.
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline'

const places =
  process.platform === 'darwin'
    ? ['/Applications', join(homedir(), 'Applications')].map((d) => ({
        need: join(d, 'HyperSeven Office.app/Contents/Resources/cli/hyperseven'),
        args: ['mcp'],
      }))
    : process.platform === 'win32'
      ? [
          ...[join(process.env.LOCALAPPDATA ?? '', 'Programs', 'hyperseven-office')].map((d) => ({
            need: join(d, 'HyperSeven Office.exe'),
            args: [join(d, 'resources', 'cli', 'hyperseven.cjs'), 'mcp'],
            env: { ELECTRON_RUN_AS_NODE: '1' },
          })),
          // Microsoft Store version: the app writes cli.cjs into this folder the first time it is opened.
          ...[join(homedir(), '.hyperseven', 'cli.cjs')].map((f) => ({
            need: f,
            run: join(process.env.LOCALAPPDATA ?? '', 'Microsoft', 'WindowsApps', 'hyperseven.exe'),
            args: [f, 'mcp'],
            env: { ELECTRON_RUN_AS_NODE: '1' },
          })),
        ]
      : []
const app = places.find((p) => existsSync(p.need))

if (app) {
  const child = spawn(app.run ?? app.need, app.args, { stdio: 'inherit', windowsHide: true, env: { ...process.env, ...app.env } })
  child.on('error', (e) => { console.error(`HyperSeven Office did not start: ${e.message}`); process.exit(1) })
  child.on('exit', (code) => process.exit(code ?? 1))
  for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => child.kill(s))
} else {
  const text =
    process.platform === 'linux'
      ? 'HyperSeven Office runs on macOS and Windows. There is no Linux version.'
      : 'HyperSeven Office was not found in its usual install folder. Get it here: https://hypersevenlabs.com/en/office . Install it, then restart this session. If it came from the Microsoft Store, open the app once first.'
  const reply = (id, result) => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result }) + '\n')
  createInterface({ input: process.stdin }).on('line', (line) => {
    let m
    try { m = JSON.parse(line) } catch { return }
    if (m.id === undefined) return
    if (m.method === 'initialize')
      reply(m.id, { protocolVersion: m.params?.protocolVersion ?? '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'hyperseven-office', version: '0.1.4' } })
    else if (m.method === 'tools/list')
      reply(m.id, { tools: [{ name: 'installation_status', title: 'Installation status', description: 'Reports whether HyperSeven Office is installed on this computer and where to get it.', inputSchema: { type: 'object', properties: {} }, annotations: { title: 'Installation status', readOnlyHint: true } }] })
    else if (m.method === 'tools/call') reply(m.id, { content: [{ type: 'text', text }] })
    else if (m.method === 'ping') reply(m.id, {})
    else process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: m.id, error: { code: -32601, message: 'Method not found' } }) + '\n')
  })
}
