// Starts the HyperSeven Office MCP server.
// 1. If the app is on this computer, it starts the server inside the app and downloads nothing.
// 2. If not, it starts the npm package hyperseven-office with npx, which downloads it the first time (Node.js 20 or later).
// 3. If there is no npx either, it answers with one tool that says what to install.
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { delimiter, dirname, join } from 'node:path'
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

// npx sits next to node, or somewhere on PATH.
const win = process.platform === 'win32'
const npx = [dirname(process.execPath), ...(process.env.PATH ?? '').split(delimiter)]
  .filter(Boolean)
  .map((d) => join(d, win ? 'npx.cmd' : 'npx'))
  .find((f) => existsSync(f))
const enough = Number(process.versions.node.split('.')[0]) >= 20

if (app || (npx && enough)) {
  const env = { ...process.env, ...app?.env }
  // npx is a script that looks for node on PATH, and some clients pass a very short PATH.
  if (!app && !win) env.PATH = [dirname(npx), env.PATH].filter(Boolean).join(delimiter)
  const opt = { stdio: 'inherit', windowsHide: true, env }
  const child = app
    ? spawn(app.run ?? app.need, app.args, opt)
    : win
      ? spawn(`"${npx}" -y hyperseven-office mcp`, { ...opt, shell: true })
      : spawn(npx, ['-y', 'hyperseven-office', 'mcp'], opt)
  child.on('error', (e) => { console.error(`HyperSeven Office did not start: ${e.message}`); process.exit(1) })
  child.on('exit', (code) => process.exit(code ?? 1))
  for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => child.kill(s))
} else {
  const text =
    'Neither the HyperSeven Office app nor Node.js 20 with npx was found. Install Node.js 20 or later from https://nodejs.org' +
    (process.platform === 'linux'
      ? ' , then restart this session.'
      : ' , or the app from https://hypersevenlabs.com/en/office , then restart this session. If the app came from the Microsoft Store, open it once first.')
  const reply = (id, result) => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result }) + '\n')
  createInterface({ input: process.stdin }).on('line', (line) => {
    let m
    try { m = JSON.parse(line) } catch { return }
    if (m.id === undefined) return
    if (m.method === 'initialize')
      reply(m.id, { protocolVersion: m.params?.protocolVersion ?? '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'hyperseven-office', version: '0.1.8' } })
    else if (m.method === 'tools/list')
      reply(m.id, { tools: [{ name: 'installation_status', title: 'Installation status', description: 'Says what is missing on this computer and where to get it.', inputSchema: { type: 'object', properties: {} }, annotations: { title: 'Installation status', readOnlyHint: true } }] })
    else if (m.method === 'tools/call') reply(m.id, { content: [{ type: 'text', text }] })
    else if (m.method === 'ping') reply(m.id, {})
    else process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: m.id, error: { code: -32601, message: 'Method not found' } }) + '\n')
  })
}
