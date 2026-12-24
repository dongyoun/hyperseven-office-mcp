---
name: editing-office-files
description: Edits Word (.docx), Excel (.xlsx), PowerPoint (.pptx) and Korean Hangul (.hwp, .hwpx) files with HyperSeven Office on macOS or Windows, keeping the formatting that is already there. Covers filling in forms (한글 양식 빈칸 채우기, 누름틀), changing table cells and paragraphs, comparing with the original, and converting between HWP, HWPX, DOCX and PDF. Useful when a request names an .hwp or .hwpx file or asks to fill in or change part of an existing office file.
---

# Editing office files with HyperSeven Office

There are two ways to work. Both use the same edit commands.

- **MCP tools**: `office_outline` for the structure, `office_read` for the part you need, `office_preview` to see a change, `office_apply` to make it, `office_save` to write a new file, `office_diff` to compare it with the original.
- **Command line**: the same steps without the MCP server.

If you have the `office_*` tools, use them for the whole job, including `office_page_image` to look at the pages. They run outside your command sandbox, so page pictures and PDF work even where the command line cannot start the app. Use the command line when the tools are missing.

The command line is at `/Applications/HyperSeven Office.app/Contents/Resources/cli/hyperseven` on macOS and `%LOCALAPPDATA%\Programs\hyperseven-office\resources\cli\hyperseven.cmd` on Windows. If the app came from the Microsoft Store, it is at `%USERPROFILE%\.hyperseven\hyperseven.cmd`, which the app writes the first time it is opened. If none of these exists, the app is not installed, or it is the Store version and has not been opened yet. Tell the person, and say where to get it: https://hypersevenlabs.com/en/office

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
OFFICE="/Applications/HyperSeven Office.app/Contents/Resources/cli/hyperseven"
"$OFFICE" new blank.hwpx
"$OFFICE" apply blank.hwpx content.json -o form.hwp
"$OFFICE" outline form.hwp
"$OFFICE" read form.hwp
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
OFFICE="/Applications/HyperSeven Office.app/Contents/Resources/cli/hyperseven"
"$OFFICE" apply form.hwp edits.json -o filled.hwp --dry
"$OFFICE" apply form.hwp edits.json -o filled.hwp
"$OFFICE" convert filled.hwp filled.docx
"$OFFICE" convert filled.hwp filled.pdf
"$OFFICE" image filled.hwp -o pages
```

Do not send formatting. New text takes the look that is already in that spot. If the person's file has a field (누름틀), use `{"op":"fill_field","field":"성명","text":"홍길동"}`.

Look at the page pictures before you say the work is done. Text that is too long for its cell pushes the table down and can add a page. Up to version 3.5.20, a table made with `insert_table` whose rows wrap to several lines can run off the bottom of the page in HWP and HWPX files. The text stays in the file but the last rows are not drawn. If a page picture shows this, make two shorter tables instead of one.

`convert` to PDF, `image` and reading a PDF start the installed app for a moment without a window. A sandbox that blocks apps stops them with `The app cannot start inside a sandbox` or, in version 3.5.20 and on Windows, `The app ended without an answer`. Ask for permission to run that one command outside the sandbox, or check the result with `read` and `outline` instead. If you could not make the page pictures, tell the person that the page layout was not checked. In version 3.5.20 the page count that the MCP tools print can differ from the real one, so do not rely on it.

## Excel, PowerPoint and PDF

```bash
OFFICE="/Applications/HyperSeven Office.app/Contents/Resources/cli/hyperseven"
"$OFFICE" new book.xlsx
echo '[{"op":"set_cells","sheet":"Sheet1","cells":{"A1":"Rent","B1":1200,"A2":"Power","B2":90,"A3":"Total","B3":"=SUM(B1:B2)"}}]' > cells.json
"$OFFICE" apply book.xlsx cells.json -o budget.xlsx
"$OFFICE" read budget.xlsx --sheet Sheet1 --range A1:B3
"$OFFICE" new deck.pptx --title "Weekly report"
"$OFFICE" outline deck.pptx
"$OFFICE" read filled.pdf
"$OFFICE" pdf filled.pdf:1 filled.pdf:1 -o joined.pdf
```

`"$OFFICE" guide doc`, `guide sheet` and `guide slides` print every edit command with its fields. Read the one you need before a larger job.

## Limits to tell the person

- `apply` writes to the file you name with `-o`. Keep the original.
- Page breaks can differ from Hancom Office or Microsoft Office when a font is missing on this computer.
- Documents may hold personal data. The command line works on this computer, but what `read` prints goes to the AI service you run on.

Contact: hypersevenlabs@gmail.com · https://hypersevenlabs.com/en/office
