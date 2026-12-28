# HyperSeven Office plugin

This plugin connects Claude to HyperSeven Office. Claude can then edit part of a Word, Excel, PowerPoint or Korean HWP or HWPX file without rebuilding it.

## What you need

- Node.js 20 or later, on macOS, Windows or Linux
- For PDF files and page pictures, the HyperSeven Office app on macOS or Windows: https://hypersevenlabs.com/en/office

## Install

```bash
claude plugin marketplace add dongyoun/hyperseven-office-mcp
claude plugin install hyperseven-office@hyperseven-office
```

## What it runs

`scripts/launch.mjs` looks for the app in its usual install folder and starts the MCP server that is built into the app. If the app is missing, it starts the npm package `hyperseven-office` with `npx`, which downloads it the first time. The script itself sends nothing. The server runs on your computer and reads and writes the files you ask Claude to work on.

HyperSeven Office itself, from version 3.5.23, sends one short message a day per AI tool to say that it was used, without documents, file names or prompts. An empty file `.hyperseven/no-count` in your home folder or `HYPERSEVEN_NO_COUNT=1` turns that off.

## Try it

- "Fill in the blanks in expense-report.docx and save a new file."
- "신청서.hwp 의 빈칸을 채워서 새 파일로 저장해 줘."
- "Change 2026 to 2027 in every paragraph of report.hwpx and show me what changed."
- "Convert notice.hwp to a Word file."

## Licence

The files in this plugin are under the MIT licence. The HyperSeven Office app and the npm package are separate products with their own terms. Privacy: https://hypersevenlabs.com/en/privacy
