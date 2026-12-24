# HyperSeven Office plugin

This plugin connects Claude to HyperSeven Office, an office app for macOS and Windows. Claude can then edit part of a Word, Excel, PowerPoint or Korean HWP or HWPX file and leave the rest as it was.

## What you need

- HyperSeven Office on this computer. Get it at https://hypersevenlabs.com/en/office
- Node.js 18 or later, which starts the connection

## Install

```bash
claude plugin marketplace add dongyoun/hyperseven-office-mcp
claude plugin install hyperseven-office@hyperseven-office
```

## What it runs

`scripts/launch.mjs` looks for the app in its usual install folder and starts the MCP server that is built into the app. The script downloads nothing and sends nothing. If the app is missing, it says where to get it. The server runs on your computer and reads and writes the files you ask Claude to work on.

## Try it

- "Fill in the blanks in expense-report.docx and save a new file."
- "신청서.hwp 의 빈칸을 채워서 새 파일로 저장해 줘."
- "Change 2026 to 2027 in every paragraph of report.hwpx and show me what changed."
- "Convert notice.hwp to a Word file."

## Licence

The files in this plugin are under the MIT licence. The HyperSeven Office app is a separate product with its own terms. Privacy: https://hypersevenlabs.com/en/privacy
