# HyperSeven Office MCP: edit HWP, HWPX, Word, Excel and PowerPoint files with an AI agent

**[English](#english) | [한국어](#한국어-한글hwphwpx-워드-엑셀-파워포인트를-ai로-고치기)**

![A blank expense report on the left and the same Word file filled in by an AI agent on the right](examples/expense-report/before-after.png)

## English

An MCP server, a skill and a command line that let AI agents such as Claude Code and Codex read and edit **Word (.docx), Excel (.xlsx), PowerPoint (.pptx) and Korean Hangul (.hwp, .hwpx)** files with one tool. It also joins and splits PDF files, and with the desktop app it reads and saves them.

- It changes the cells, paragraphs or fields you name instead of rebuilding the file, and saves each file in the format it came in.
- It compares the edited file with the original and reports what changed.
- It prints the page count before and after an edit, so the agent notices text that overflows.
- You need no Microsoft Office or Hancom Office, no sign-in and no API key. It runs on macOS, Windows and Linux with Node.js 20 or later.

The server is the npm package [hyperseven-office](https://www.npmjs.com/package/hyperseven-office). It is also inside [HyperSeven Office](https://hypersevenlabs.com/en/office?s=gh), our desktop app for macOS and Windows. Saving as PDF, reading a PDF and page pictures need the app. This repository holds a plugin, a [guide for agents](AGENTS.md) and examples.

### Give it to your agent

Paste this into an agent that can run commands on your computer:

```text
Read https://raw.githubusercontent.com/dongyoun/hyperseven-office-mcp/main/AGENTS.md
and fill in the blanks in form.docx. Keep the original and save a new file.
Ask me before you install anything.
```

The same guide is at https://hypersevenlabs.com/office/agents.md and https://dongyoun.github.io/sejong/office/agents.md.

### Connect it

**Claude Code and Codex**, on macOS, Windows and Linux with Node.js 20 or later:

```bash
claude mcp add --scope user hyperseven "--" npx -y hyperseven-office mcp
codex mcp add hyperseven "--" npx -y hyperseven-office mcp
```

Keep the quotes around `--`. PowerShell can drop it otherwise. When you run `npx` yourself and PowerShell answers `running scripts is disabled on this system`, write `npx.cmd` instead.

**Other MCP clients**:

```json
{ "mcpServers": { "hyperseven": { "command": "npx", "args": ["-y", "hyperseven-office", "mcp"] } } }
```

**In the app** (version 3.5.21 or later): open **Tools › Connect AI…** and press **Connect**. It finds Claude Code, Claude Desktop and Codex on your computer. If the app came from the Microsoft Store, copy the settings shown there into Claude Desktop instead.

**Claude Code plugin**, with the skill. It uses the app if you have it and the npm package if you do not:

```bash
claude plugin marketplace add dongyoun/hyperseven-office-mcp
claude plugin install hyperseven-office@hyperseven-office
```

**Skill only**: `npx skills add dongyoun/hyperseven-office-mcp`

### Example: an expense report in Word

On 24 December 2026 we connected version 3.5.21 to a new Codex session and gave it [a blank form](examples/expense-report/expense-report.docx) and [this request](examples/expense-report/request.txt):

> Fill in expense-report.docx for Jane Miller in the Design department. She went to Chicago, IL. Airfare was $412.60 and the hotel was $538.00. Work out the total.

It took 26 seconds. The agent filled six cells, added up $950.60, compared the result with the original and looked at a picture of the page ([result](examples/expense-report/expense-report-filled.docx)). We made the form, and the person is fictional.

### Example: one price change in Excel and a Hangul memo

A cost sheet (.xlsx) and a Korean memo (.hwpx) both say KRW 85,000/m². On 25 December 2026 we changed the price to KRW 69,000 in both with `npx hyperseven-office` 3.5.22 and saved them under new names. The formula stayed in place and both files came out at KRW 4,128,960. The two files and the message to paste are on [our website](https://hypersevenlabs.com/en/office?s=gh#ai-amounts). The price is a sample, not a quote.

### What it does not do

- In version 3.5.22 and earlier, editing one cell of a Word table can drop the link between the table and its style and change automatic column widths to fixed ones. The borders are kept on each cell. This happened in the expense report above, and the comparison in those versions does not report it, so compare how the table looks with the original. The app keeps the style and the widths from version 3.5.23. The npm package is still at 3.5.22 on 28 December 2026.
- In version 3.5.22 and earlier, saving a Hangul file as HWPX, DOCX or PDF can turn on a strikethrough that the original does not have. Of 347 public Korean forms that we converted to HWPX, 16 were affected, among them the business registration form. Saving as `.hwp` is safe. Version 3.5.23 fixes it. With an earlier version, keep the file in `.hwp`, or look for struck-through text in the result.
- It does not run macros. Old `.doc`, `.xls` and `.ppt` files can be read but are saved in the new formats.
- Hangul documents locked for distribution do not open.
- Saving as PDF, reading a PDF and page pictures need the app, so they do not work on Linux. They start the app for a moment without a window. An agent's sandbox can block that on the command line. The MCP tools are not affected.
- If a font is missing, another one is used and lines can break differently. The output names the missing font.
- The tools run on your computer, but what the agent reads goes to the AI service you use. Take care with personal data.
- **What it sends.** From version 3.5.23, on a day when an AI tool or the command line uses it, it sends one message per tool: version, operating system, where it came from, how it was used, the name of the AI tool from a fixed list, and whether it is the first use of that day, week or month. It does not send documents, file names or prompts. To turn this off, create an empty file `.hyperseven/no-count` in the home folder, or set `HYPERSEVEN_NO_COUNT=1`. Details: https://hypersevenlabs.com/en/privacy

## 한국어: 한글(HWP·HWPX), 워드, 엑셀, 파워포인트를 AI로 고치기

Claude Code, Codex 같은 AI 에이전트가 **한글(.hwp, .hwpx), 워드(.docx), 엑셀(.xlsx), 파워포인트(.pptx)** 파일을 한 도구로 읽고 고치게 하는 MCP 서버와 명령줄입니다. PDF는 합치고 나눌 수 있고, 앱이 있으면 읽고 저장하는 것도 됩니다.

- `.hwp` 파일의 표 칸 하나, 문단 하나만 고치고 다시 `.hwp`로 저장합니다. 문서를 통째로 다시 쓰지 않습니다.
- 누름틀과 표 빈칸을 채웁니다. 원본과 고친 파일을 견줘 바뀐 글을 보여 줍니다.
- 한컴오피스나 MS 오피스가 없어도 됩니다. 로그인과 API 키도 필요 없습니다.
- Node.js 20 이상이 있으면 맥, 윈도우, 리눅스에서 됩니다.

npm 패키지 [hyperseven-office](https://www.npmjs.com/package/hyperseven-office)로 받아 쓰고, 맥과 윈도우용 앱인 [하이퍼세븐 오피스](https://hypersevenlabs.com/office?s=gh)에도 들어 있습니다. PDF로 저장하기, PDF 읽기, 쪽을 그림으로 보기는 앱이 있어야 합니다. 이 저장소에는 플러그인, AI가 읽는 안내문, 예제가 있습니다.

### AI에게 맡기기

명령을 실행할 수 있는 AI에게 이 글을 붙여 넣으세요.

```text
https://raw.githubusercontent.com/dongyoun/hyperseven-office-mcp/main/AGENTS.md 를 읽고
신청서.hwp 의 빈칸을 채워 줘. 원본은 그대로 두고 새 파일로 저장해.
설치가 필요하면 먼저 나한테 물어봐.
```

같은 안내문이 https://hypersevenlabs.com/office/agents.md 와 https://dongyoun.github.io/sejong/office/agents.md 에도 있습니다.

### 연결하기

**Claude Code와 Codex** (맥, 윈도우, 리눅스. Node.js 20 이상)

```bash
claude mcp add --scope user hyperseven "--" npx -y hyperseven-office mcp
codex mcp add hyperseven "--" npx -y hyperseven-office mcp
```

`--`의 따옴표를 빼면 윈도우 PowerShell에서 오류가 날 수 있습니다. PowerShell에서 `npx`를 직접 쳤을 때 스크립트를 실행할 수 없다고 나오면 `npx.cmd`로 쓰세요.

**앱에서** 연결할 수도 있습니다. 3.5.21부터 **도구 › AI 연결…** 에서 **연결**을 누르면 이 컴퓨터의 Claude Code, Claude Desktop, Codex를 찾아서 이어 줍니다. 마이크로소프트 스토어에서 받은 앱은 Claude Desktop만 창에 나오는 설정을 복사해 넣습니다.

**Claude Code 플러그인**에는 스킬도 들어 있습니다. 앱이 있으면 앱을, 없으면 npm 패키지를 씁니다.

```bash
claude plugin marketplace add dongyoun/hyperseven-office-mcp
claude plugin install hyperseven-office@hyperseven-office
```

**다른 MCP 클라이언트**

```json
{
  "mcpServers": {
    "hyperseven": {
      "command": "npx",
      "args": ["-y", "hyperseven-office", "mcp"]
    }
  }
}
```

스킬만 넣으려면 `npx skills add dongyoun/hyperseven-office-mcp` 를 쓰세요.

### 예제: 엑셀과 한글 금액 같이 고치기

엑셀 계산표와 한글 메모에 똑같이 ㎡당 85,000원이라고 적혀 있습니다. 2026년 12월 25일에 `npx hyperseven-office` 3.5.22로 단가를 69,000원으로 바꿔 새 이름으로 저장했더니, 계산식은 그대로 남고 두 파일 모두 4,128,960원이 됐습니다. 두 파일과 붙여 넣을 글은 [홈페이지](https://hypersevenlabs.com/office?s=gh#ai-amounts)에 있습니다. 단가는 예시라 실제 견적으로 쓸 수 없습니다.

### 예제: 출장 신청서

[examples/trip-form](examples/trip-form)의 양식은 저희가 만들었고 이름은 가상입니다. 명령 14개로 빈칸을 채웠습니다.

```bash
npx -y hyperseven-office outline trip-form.hwp                              # 표와 누름틀의 주소 보기
npx -y hyperseven-office apply trip-form.hwp edits.json -o trip-filled.hwp  # 빈칸 채우기
```

[edits.json](examples/trip-form/edits.json) · [빈 양식](examples/trip-form/trip-form.hwp) · [채운 파일](examples/trip-form/trip-filled.hwp) · [PDF](examples/trip-form/trip-filled.pdf)

두 파일을 `office_diff`로 견주면 스타일 정의와 표 구조가 '같음'으로 나옵니다.

**처음 보는 AI도 되는지** 시험했습니다. 2026년 12월 24일, 새로 연 Codex에 [안내문](AGENTS.md)과 빈 양식만 주고 다른 내용으로 채워 달라고 했습니다. 29초 만에 빈칸을 모두 채우고 합계도 맞게 넣었습니다([결과](examples/trip-form/codex)). 쪽 그림은 Codex의 격리 환경이 앱을 막아서 만들지 못했습니다.

3.5.21을 연결한 Codex에는 목적 칸이 넘치도록 긴 글을 줬습니다. 고친 뒤 쪽수가 1쪽에서 3쪽으로 늘어난 것을 AI가 보고, 여백을 줄여 2쪽으로 맞춘 다음 그렇게 했다고 알려 줬습니다. 52초 걸렸습니다.

### 안 되는 것

- 3.5.22까지는 워드 표의 칸을 고치면 표와 스타일의 연결이 풀리고, 자동이던 열 너비가 고정될 수 있습니다. 테두리는 칸마다 남습니다. 비교 기능도 이 변화를 알려 주지 않으니 표 모양을 원본과 비교해 주세요. 앱은 3.5.23부터 표 스타일과 열 너비를 그대로 둡니다. npm 패키지는 2026년 12월 28일에 아직 3.5.22입니다.
- 3.5.22까지는 한글 파일을 HWPX, DOCX, PDF로 저장할 때 원본에 없는 취소선이 켜질 수 있습니다. 공개 서식 347개를 HWPX로 바꿔 보니 사업자등록 신청서 등 16개가 그랬습니다. HWP로 저장하면 괜찮습니다. 3.5.23에서 고쳤습니다. 이전 버전으로 바꾼 파일이 있다면 원본에서 다시 저장해 주세요.
- 배포용 문서는 명령줄과 MCP로 열지 않습니다. 만든 사람이 읽기 전용으로 묶어 둔 파일입니다.
- 매크로는 다루지 않습니다. 옛 형식(.doc, .xls, .ppt)은 읽어서 새 형식으로 저장합니다.
- PDF 저장, 쪽 그림, PDF 읽기는 앱이 있어야 해서 리눅스에서는 안 됩니다. 앱을 창 없이 잠깐 켜서 처리합니다. AI의 격리 환경이 이것을 막을 수 있습니다.
- 3.5.20까지는 AI가 `insert_table`로 넣은 긴 표가 한글 파일에서 종이 밖으로 잘릴 수 있습니다. 3.5.21에서 고쳤습니다.
- 글꼴이 없으면 다른 글꼴로 그려서 줄이 바뀔 수 있습니다. 그때는 어떤 글꼴이 없는지 알려 줍니다.
- 명령줄은 이 컴퓨터에서 돌지만, AI가 읽은 내용은 쓰시는 AI 서비스로 갑니다. 개인정보가 든 문서는 주의하세요.
- **보내는 것.** 3.5.23부터 AI 도구나 명령줄로 쓴 날에 도구마다 하루 한 번 버전, 운영체제, 받은 곳, 쓴 방식, 정해 둔 목록에 있는 AI 도구 이름, 그날·그 주·그 달의 첫 사용인지를 보냅니다. 문서 내용, 파일 이름, AI에게 한 말은 보내지 않습니다. 끄려면 사용자 폴더에 빈 파일 `.hyperseven/no-count`를 만들거나 `HYPERSEVEN_NO_COUNT=1`을 설정하세요. 자세한 내용은 https://hypersevenlabs.com/privacy 에 있습니다.

## Who makes this

HyperSeven Labs makes the app and this repository. An AI wrote the guide and the examples here, and we ran the guide's commands on macOS with the app (3.5.23), and on Windows and Linux with the npm package (3.5.22, [test](.github/workflows/guide.yml)). We have not yet run the plugin on Windows with the app installed.

The files in this repository are under the MIT licence. The app and the npm package are separate, closed-source products with their own terms. Microsoft, Word, Excel, PowerPoint, 한글, HWP and other product names belong to their owners. We are not affiliated with them.

Contact: hypersevenlabs@gmail.com · [Issues](https://github.com/dongyoun/hyperseven-office-mcp/issues)
