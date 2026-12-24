# HyperSeven Office MCP: AI 에이전트로 한글(HWP·HWPX) 양식을 서식 그대로 채우기

**[한국어](#한국어) | [English](#english)**

![출장 신청서 양식(왼쪽)과 AI 명령으로 빈칸을 채운 파일(오른쪽)](examples/trip-form/before-after.png)

## 한국어

Claude Code, Codex 같은 AI 에이전트가 **한글(.hwp, .hwpx), 워드(.docx), 엑셀(.xlsx), 파워포인트(.pptx)** 파일을 한 도구로 읽고 고치게 하는 MCP 서버와 명령줄입니다. PDF는 읽고, 합치고, 한글이나 워드 파일로 바꿉니다.

- `.hwp` 파일의 표 칸 하나, 문단 하나만 고치고 다시 `.hwp`로 저장합니다. 나머지 서식은 건드리지 않습니다.
- 누름틀과 표 빈칸을 채웁니다. 원본과 고친 파일을 견줘 표 구조와 스타일이 그대로인지 확인합니다.
- 한컴오피스나 MS 오피스가 없어도 됩니다. 로그인과 API 키도 필요 없습니다.
- 맥과 윈도우에서 돕니다. 리눅스판은 없습니다.

MCP 서버와 명령줄은 무료 앱 [하이퍼세븐 오피스](https://hypersevenlabs.com/office?s=gh)에 들어 있습니다. 이 저장소에는 앱을 찾아 연결하는 플러그인, AI가 읽는 안내문, 예제가 있습니다.

### AI에게 맡기기

맥이나 윈도우에서 명령을 실행할 수 있는 AI에게 이 글을 붙여 넣으세요.

```text
https://raw.githubusercontent.com/dongyoun/hyperseven-office-mcp/main/AGENTS.md 를 읽고
신청서.hwp 의 빈칸을 채워 줘. 원본은 그대로 두고 새 파일로 저장해.
설치가 필요하면 먼저 나한테 물어봐.
```

### 연결하기

앱을 먼저 설치하세요: https://hypersevenlabs.com/office?s=gh

**Claude Code** 플러그인 (Node.js 18 이상)

```bash
claude plugin marketplace add dongyoun/hyperseven-office-mcp
claude plugin install hyperseven-office@hyperseven-office
```

**Codex** (맥)

```bash
codex mcp add hyperseven-office -- "/Applications/HyperSeven Office.app/Contents/Resources/cli/hyperseven" mcp
```

**다른 MCP 클라이언트** (맥)

```json
{
  "mcpServers": {
    "hyperseven-office": {
      "command": "/Applications/HyperSeven Office.app/Contents/Resources/cli/hyperseven",
      "args": ["mcp"]
    }
  }
}
```

스킬만 넣으려면 `npx skills add dongyoun/hyperseven-office-mcp` 를 쓰세요.

윈도우는 앱의 **도구 › AI 연결 (MCP)** 에 나오는 줄을 복사하세요.

### 예제: 출장 신청서

[examples/trip-form](examples/trip-form)의 양식은 저희가 만들었고 이름은 가상입니다. 명령 14개로 빈칸을 채웠습니다.

```bash
OFFICE="/Applications/HyperSeven Office.app/Contents/Resources/cli/hyperseven"
"$OFFICE" outline trip-form.hwp                              # 표와 누름틀의 주소 보기
"$OFFICE" apply trip-form.hwp edits.json -o trip-filled.hwp  # 빈칸 채우기
```

[edits.json](examples/trip-form/edits.json) · [빈 양식](examples/trip-form/trip-form.hwp) · [채운 파일](examples/trip-form/trip-filled.hwp) · [PDF](examples/trip-form/trip-filled.pdf)

두 파일을 `office_diff`로 견주면 스타일 정의와 표 구조가 '같음'으로 나옵니다.

**처음 보는 AI도 되는지** 시험했습니다. 2026년 12월 24일, 새로 연 Codex에 [안내문](AGENTS.md)과 빈 양식만 주고 다른 내용으로 채워 달라고 했습니다. 29초 만에 빈칸을 모두 채우고 합계도 맞게 넣었습니다([결과](examples/trip-form/codex)). 쪽 그림은 Codex의 격리 환경이 앱을 막아서 만들지 못했습니다.

### 안 되는 것

- 배포용 문서는 고칠 수 없습니다. 만든 사람이 읽기 전용으로 묶어 둔 파일입니다.
- 매크로는 다루지 않습니다. 옛 형식(.doc, .xls, .ppt)은 읽어서 새 형식으로 저장합니다.
- PDF 저장, 쪽 그림, PDF 읽기는 앱을 창 없이 잠깐 켭니다. AI의 격리 환경이 이것을 막을 수 있습니다.
- 글꼴이 없으면 다른 글꼴로 그려서 줄이 바뀔 수 있습니다. 그때는 어떤 글꼴이 없는지 알려 줍니다.
- 명령줄은 이 컴퓨터에서 돌지만, AI가 읽은 내용은 쓰시는 AI 서비스로 갑니다. 개인정보가 든 문서는 주의하세요.

## English

An MCP server and command line that let AI agents such as Claude Code and Codex read and edit Korean Hangul (`.hwp`, `.hwpx`), Word, Excel and PowerPoint files with one tool. It also reads, joins and converts PDF files.

It changes only the cells, paragraphs or fields you name and leaves the other formatting alone. It saves `.hwp` as `.hwp`. You need no Hancom Office or Microsoft Office, no sign-in and no API key. It runs on macOS and Windows. There is no Linux build.

The server is inside [HyperSeven Office](https://hypersevenlabs.com/en/office?s=gh), a free app. This repository holds the plugin that finds the app, a [guide for agents](AGENTS.md) and an example.

Paste this into your agent:

```text
Read https://raw.githubusercontent.com/dongyoun/hyperseven-office-mcp/main/AGENTS.md
and fill in the blanks in form.hwp. Keep the original and save a new file.
Ask me before you install anything.
```

On 24 December 2026 we gave a new Codex session only the guide, a blank form and the values. It filled the form in 29 seconds, including the total ([result](examples/trip-form/codex)). It could not make the page picture, because its sandbox blocked the app.

The connection lines are in the Korean section above and are the same in English.

## Who makes this

HyperSeven Labs makes the app and this repository. An AI wrote the guide and the example here, and we ran its macOS editing commands with version 3.5.20. We have not yet run the plugin on Windows.

The files in this repository are under the MIT licence. The app is a separate, closed-source product with its own terms. 한글, HWP and other product names belong to their owners. We are not affiliated with them.

Contact: hypersevenlabs@gmail.com · [Issues](https://github.com/dongyoun/hyperseven-office-mcp/issues)
