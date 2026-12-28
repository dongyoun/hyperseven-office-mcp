---
name: editing-office-files
description: Edits Word (.docx), Excel (.xlsx), PowerPoint (.pptx) and Korean Hangul (.hwp, .hwpx) files on macOS, Windows or Linux with HyperSeven Office, without rebuilding the document. Covers filling in forms (한글 양식 빈칸 채우기, 누름틀), changing table cells and paragraphs, comparing with the original, and converting between HWP, HWPX, DOCX and PDF. Useful when a request names an .hwp or .hwpx file or asks to fill in or change part of an existing office file.
---

# Editing office files with HyperSeven Office

There are two ways to work. Both use the same edit commands.

- **MCP tools**: `office_outline` for the structure, `office_read` for the part you need, `office_preview` to see a change, `office_apply` to make it, `office_save` to write a new file, `office_diff` to compare it with the original.
- **Command line**: `npx -y hyperseven-office`, the same steps without the MCP server. It needs Node.js 20 or later. `npx` downloads the package from npm (1.2 MB) the first time, so ask the person before the first run. If PowerShell answers `running scripts is disabled on this system`, write `npx.cmd` in place of `npx`.

If you have the `office_*` tools, use them for the whole job, including `office_page_image` to look at the pages when it is in the list. They run outside your command sandbox, so page pictures and PDF work even where the command line cannot start the app. Use the command line when the tools are missing.

Saving as PDF, reading a PDF and page pictures need the HyperSeven Office app on macOS or Windows. Everything else works without it. The npm command finds the app by itself, except when it came from the Microsoft Store. Without Node.js, the app's own command line does the same job. Use its path in place of `npx -y hyperseven-office`:

- macOS: `"/Applications/HyperSeven Office.app/Contents/Resources/cli/hyperseven"`
- Windows: `"%LOCALAPPDATA%\Programs\hyperseven-office\resources\cli\hyperseven.cmd"`
- Windows, installed from the Microsoft Store: `"%USERPROFILE%\.hyperseven\hyperseven.cmd"`. The app writes this file the first time it is opened.

PDF and page pictures need the app in version 3.5.20 or later. If the app is older than 3.5.21, use the npm command or ask the person to update: with the older command line, page counts can be wrong, and a long table made with `insert_table` can run off the bottom of the page in HWP and HWPX files. From version 3.5.23 there is also a `diff` command, `apply` prints how much an edited table grew, and a Word table keeps its style. The npm package and the app can be at different versions, so check with `npx -y hyperseven-office --version` or the same option of the app's command line.

If there is neither Node.js nor the app, tell the person where to get them: https://nodejs.org or https://hypersevenlabs.com/en/office

Keep the original file. Save to a new name unless the person asks otherwise. Do not guess personal details such as names, dates or amounts: ask for them.

## Edit part of a document (command line)

The order is always the same: look at the structure, read only what you need, try the change, save a copy, compare.

To try it without a file of your own, save this as `content.json`:

```json
[
 {"op":"insert_markdown","markdown":"# Request form\n\n| Item | Entry |\n|---|---|\n| Name |  |\n| Department |  |\n| Date |  |\n\nPlease submit this form by Friday."}
]
```

and make a form out of it:

```bash
npx -y hyperseven-office new blank.hwpx
npx -y hyperseven-office apply blank.hwpx content.json -o form.hwp
npx -y hyperseven-office outline form.hwp
npx -y hyperseven-office read form.hwp
```

`outline` prints the address of every table and field. `read` prints paragraphs with theirs. A paragraph is `p<section>.<number>`, a table is `t<section>.<paragraph>.<number>`, and a field is `f<number>` or its name. Table rows and columns count from 0.

Save the edits as `edits.json`. Use the table address that `outline` printed:

```json
[
 {"op":"set_cell","table":"TABLE","row":1,"col":1,"text":"Jane Doe"},
 {"op":"set_cell","table":"TABLE","row":2,"col":1,"text":"Planning"},
 {"op":"replace_text","find":"Friday","replace":"Monday"}
]
```

```bash
npx -y hyperseven-office apply form.hwp edits.json -o filled.hwp --dry
npx -y hyperseven-office apply form.hwp edits.json -o filled.hwp
npx -y hyperseven-office read filled.hwp
npx -y hyperseven-office convert filled.hwp filled.docx
```

Do not send formatting. New text takes the look that is already in that spot. If the person's file has a field (누름틀), use `{"op":"fill_field","field":"성명","text":"홍길동"}`.

`apply` prints the page count, for example `Pages: 1 → 3`. Text that is too long for its cell pushes the table down and can add a page. The count also works without the app. If it grew and the person did not ask for that, tell the person.

If `apply` ends with exit code 1, at least one edit failed and the result is incomplete. Correct the edit that it names and run `apply` on the original again.

From version 3.5.23, `diff form.hwp filled.hwp` lists what changed between two Hangul or Word files: text, table structure and styles.

### See the page (needs the app)

With the app on this computer, save a PDF and look at the page pictures before you say the work is done:

```bash
npx -y hyperseven-office convert filled.hwp filled.pdf
npx -y hyperseven-office image filled.hwp -o pages
npx -y hyperseven-office read filled.pdf
```

These three start the app for a moment without a window. A sandbox that blocks apps stops them with `The app cannot start inside a sandbox` or `The app ended without an answer`. Ask for permission to run that one command outside the sandbox. If you could not make the page pictures, tell the person that the page layout was not checked.

## Excel and PowerPoint

Save this as `cells.json`:

```json
[
 {"op":"set_cells","sheet":"Sheet1","cells":{"A1":"Rent","B1":1200,"A2":"Power","B2":90,"A3":"Total","B3":"=SUM(B1:B2)"}}
]
```

```bash
npx -y hyperseven-office new book.xlsx
npx -y hyperseven-office apply book.xlsx cells.json -o budget.xlsx
npx -y hyperseven-office read budget.xlsx --sheet Sheet1 --range A1:B3
npx -y hyperseven-office new deck.pptx --title "Weekly report"
npx -y hyperseven-office outline deck.pptx
```

`guide doc`, `guide sheet` and `guide slides` print every edit command with its fields. Read the one you need before a larger job. `pdf a.pdf b.pdf:1-3 -o joined.pdf` joins PDF files or takes pages out of them, and works without the app.

## Limits to tell the person

- `apply` writes to the file you name with `-o`. Keep the original.
- In version 3.5.22 and earlier, editing one cell of a Word (`.docx`) table can drop the link between the table and its style and change automatic column widths to fixed ones. The borders are kept on each cell, and `office_diff` still answers `Table structure: same`. Compare how the table looks with the original, and tell the person about the change. Version 3.5.23 keeps the style and the widths.
- In version 3.5.22 and earlier, saving a Hangul file as HWPX, DOCX or PDF can turn on a strikethrough that the original does not have. Of 347 public Korean forms that we converted to HWPX, 16 were affected, among them the business registration form. Saving as `.hwp` is safe. Version 3.5.23 fixes it. With an earlier version, keep the file in `.hwp`, or look for struck-through text in the result.
- Page breaks can differ from Hancom Office or Microsoft Office when a font is missing on this computer.
- Documents may hold personal data. The command line works on this computer, but what `read` prints goes to the AI service you run on.
- **What HyperSeven Office sends.** From version 3.5.23, on a day when an AI tool or the command line uses it, it sends one message per tool: version, operating system, where it came from, how it was used, the name of the AI tool from a fixed list, and whether it is the first use of that day, week or month. It does not send documents, file names or prompts. To turn this off, create an empty file `.hyperseven/no-count` in the home folder, or set `HYPERSEVEN_NO_COUNT=1`. Details: https://hypersevenlabs.com/en/privacy

Contact: hypersevenlabs@gmail.com · https://hypersevenlabs.com/en/office
