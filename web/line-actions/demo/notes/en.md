# Line Actions Demo

Move the mouse to the start of any line and a line badge appears (T / H1 / H2 / > / ·- / 1. / [ ] / </> / — / ▦ / !). **Click the badge**, or just hover it, to open the toolbar for that line.

This is a hands-on tour of the plugin: a suggested demo route, a line-badge reference, ready-to-edit examples for all six categories, callout types, the Slash command menu and right-click link editing, plus a cheat sheet. Everything lives in memory — reload to reset.

## Demo route

Walk through these ten steps to show every major feature (about 2–3 minutes):

1. Hover a plain paragraph to reveal its line badge (T), then click the badge to open the toolbar.
2. Format → Heading 1 and watch the badge change from T to H1.
3. Adjust → Swap with line below, then Swap with line above to swap back.
4. Edit → Cut line (or Delete line), then Undo / Redo.
5. Insert → Insert current date (at the cursor), then try Insert tag.
6. Insert → Insert callout and pick a type from the list.
7. Select some text and use the selection toolbar: bold, highlight, then clear formatting.
8. Select three lines and use Multiline blocks → Task list or Callout.
9. Open the plugin settings from the gear icon and look at General, Commands, About and the new Slash menu options.
10. Type `/` on an empty line to try the Slash menu, right-click a link to edit it; reload the page (or press Reset) to start over.

## Line badge reference

Hover each line below and watch the badge change:

- **T** plain paragraph
- **H1 ~ H6** headings 1–6
- **>** quote
- **·-** bullet list
- **1.** numbered list
- **[ ]** task list
- **</>** code block
- **—** horizontal rule
- **▦** table
- **!** callout

The `</>` badge for a code block shows up when you hover the language label at the top-right of the block (e.g. `js`); the `▦` badge for a table shows when you hover the table itself, and clicking the table switches it back to per-line source where every row also shows `▦`.

## Text formatting

Select any part of this paragraph to pop up the **selection toolbar**: bold, italic, strikethrough, highlight, inline code, link, comment, or clear formatting.

This line shows common inline syntax: **bold**, *italic*, ~~strikethrough~~, ==highlight==, `inline code`, [Markdown link](https://github.com/ichris007/line-actions), [[wikilink]], [[wikilink|alias]], ![[embed note]], tag #line-actions, %%comment%%, footnote[^1], inline math $a^2 + b^2 = c^2$.

> This is a blockquote. Hover this line and see what the line badge turns into.

> [!tip] Tip callout
> Pick a type in "Insert → Insert callout", or use "Multiline blocks → Callout" to turn the selected lines into a callout.

> [!warning] Warning callout
> Callouts come in 13 types (note, tip, warning, danger, example …), each with its own color and icon. There is a dedicated section at the end.

### Heading levels

#### Heading 4 sample

##### Heading 5 sample

###### Heading 6 sample

H1 is the document title and H2 / H3 are the section headings above; this block shows H4–H6. To try "Format → Heading 1", convert the line below:

Try turning this line into a heading

## Lists and tasks

- Unordered list item one
- Unordered list item two
  - Indented child item (try "Adjust → Increase indent / Decrease indent")

1. Ordered list item one
2. Ordered list item two
3. Ordered list item three

- [ ] Todo: click me to check
- [x] Done item
- [ ] Click the checkbox again to uncheck

Hover the task list line: its line badge is `[ ]`. Clicking the checkbox toggles `[ ]` / `[x]` right in the source.

## Code, tables and math

```js
// The line badge is </>; use "Multiline blocks" to convert it to another block
const greeting = "hello line actions";

function greet(name) {
  console.log(greeting, name);
  return 42;
}
```

| Category | Commands | What it does |
| --- | --- | --- |
| Format | 12 | Paragraph, H1–H6, lists, tasks, quote, inline code |
| Adjust | 6 | Indent, promote/demote heading, swap with line above/below |
| Edit | 5 | Copy, cut, delete, undo, redo |
| Insert | 14 | Date, time, wikilink, embed, link, tag, attachment, task, footnote, code block, callout, horizontal rule, table, math block |
| Selection format | 8 | Bold, italic, strikethrough, highlight, inline code, link, comment, clear formatting |
| Multiline blocks | 11 | Convert selected lines to list, code block, callout or quote; indent, align to left, remove empty lines, clear block formatting |

Hover the table: the line badge is `▦`. Click the table to switch back to per-line source.

---

The horizontal rule above has the `—` badge; below is a math block:

$$
E = mc^2
$$

## Format

The first category of the line toolbar, applied to the line under the cursor:

- Paragraph / Heading 1–6
- Bullet list / Numbered list / Task list / Quote / Inline code

Try converting these lines into different formats:

Try turning this line into a Heading 2
Try turning this line into a task list
Try turning this line into a quote
Try turning this line into inline code

## Adjust

- Increase indent / Decrease indent: applies to the current line or selected lines; each step adds one tab (decreasing removes a leading tab, or up to 4 spaces)
- Promote heading / Demote heading: moves a heading between H1–H6 — promote: H2 → H1 (promoting an H1 strips the marker back to plain text); demote: H1 → H2 … H6, and demoting a plain line turns it into an H1
- Swap with line above / Swap with line below: move the current line up or down

Try "Swap with line above / below" on these three lines:

First line: move me down
Second line: move me up
Third line: anything goes

## Edit

- Copy line: copies the text of the current line to the clipboard (the note is not changed)
- Cut line: copies it to the clipboard and removes the line
- Delete line/paragraph: removes the line under the cursor
- Undo / Redo: undo or redo the last edit (same as Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z)

Pick a line to copy or cut (this one works):

## Insert

Inline inserts at the cursor: current date, current time, wikilink [[]], embed ![[ ]], Markdown link, tag, image/attachment, task, footnote.

Block inserts for the whole line: code block, callout, horizontal rule, table, math block.

Notes: "Insert Markdown link" opens an input for the URL (it tries to prefill from the clipboard); "Insert footnote" puts `[^n]` at the cursor and appends the matching definition at the end of the note; "Insert image/attachment" uses a file picker in this demo and inserts `![[file name]]`.

Put the cursor at the end of the line below and try "Insert → Insert current date / Insert current time / Insert tag":

Insert here:

## Selection format

Select any text in the note and the selection toolbar pops up automatically:

- Bold **text**, italic *text*, strikethrough ~~text~~, highlight ==text==, inline code `text`
- Link [text](url), comment %%text%%, clear formatting (strip the markers around the selection)

Select a word in this sentence to try it: bold me, italicize me, highlight me, or make me inline code.

## Multiline blocks

Drag-select (or Shift+click) several consecutive lines, then click the line badge → "Multiline blocks":

- Bullet list / Numbered list / Task list / Code block / Callout (first line as title) / Quote
- Increase indent / Decrease indent / Align to line start / Remove empty lines / Clear block formatting

"Callout (first line as title)" uses the first line as the title, and running it on an existing callout turns it back into plain lines; "Code block" removes the fences when the selection is already fenced; "Clear block formatting" only strips leading block markers (heading, quote, list markers) and keeps indentation.

Select the three lines below and try "Multiline blocks → Task list" or "Callout":

To do: tidy up the weekly report
To do: reply to email
To do: update the docs

## Callout types

> [!note] Note
> The default blue-ish callout.

> [!tip] Tip
> Green-ish, good for small tips.

> [!warning] Warning
> Orange-ish, good for things to watch out for.

> [!danger] Danger
> Red-ish, good for risky steps.

> [!example] Example
> Purple-ish, good for examples.

## Settings and customization

Click the gear icon at the top-right of the toolbar (or "Open plugin settings" in the sidebar):

- General: language, line-start toolbar (position, layout, gap), first/second-level menu trigger modes, command display, hover delay, selection toolbar, Slash menu (enable, empty-line hint, recent/pinned, fuzzy search, show category)
- Commands: the six categories — enable/disable, reorder, change icons, and add custom commands (text snippet, code snippet, wrap, block, Obsidian command)
- About: plugin info, version, GitHub link

## Cheat sheet

- Hover a line start → click the badge to open the toolbar; **double-click an empty line** opens its toolbar too; type `/` on an empty line for the Slash menu
- The toolbar's first row has 6 categories, the second row has the current category's commands, and the gear at the top-right opens settings
- Select text in the note → the selection toolbar pops up automatically; right-click a link → "Edit Link (Line Actions)"
- The three buttons under "Command palette" in the sidebar mirror the plugin's three commands in Obsidian's command palette
- The top-right corner switches dark/light theme, 中文/English, and resets the note

[^1]: A footnote definition; footnote references render as superscript in Live Preview.


## Slash command menu (new in v0.7)

Put the cursor at the start of the empty line below: a faint hint says "Press '/' for commands". Type `/` to open the searchable command menu — arrow keys navigate, Enter runs, Esc closes. Keep typing to fuzzy-search across categories, e.g. `/heading 1`.


Recently used commands appear at the top; click the pin icon to keep favorites (counts and ordering are configurable in Settings). Commands with an Obsidian hotkey show it on the right. Line-prefix commands leave the cursor after the new marker so you can keep typing.

> [!tip] Keyboard-only callout picker
> When the callout type picker opens, use ↑ ↓ ← → to move the highlight (wrapping around), Home / End to jump to the first/last item, Enter to confirm and Esc to cancel; modified combinations (⌘ / Ctrl / Alt) are left to Obsidian. Opening the selection toolbar after Shift + Arrow selection is an optional setting, off by default.

## Edit links from the context menu (new in v0.8)

Put the cursor inside the [Markdown link](https://github.com/ichris007/line-actions) in the note above (or select the whole link), right-click and choose "Edit Link (Line Actions)" to replace just that link's text and URL. Empty the URL field and confirm to turn the link into plain text; an image link degrades to its alt text, dropping `!`, the size suffix and the title.

The empty-line hint can be turned off under Settings → General → Slash menu → "Show hint on empty lines"; right-click link editing needs no extra setting.


