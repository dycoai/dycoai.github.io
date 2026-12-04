# DyCoAI

Copyright (c) 2026 DyCoAI. All rights reserved. This is proprietary software
for the copyright holder's personal use; no public license is granted.
See [LICENSE](LICENSE). Third-party components retain their own licenses.

A Hugo theme and standalone site starter with a text-first homepage, shared top navigation, Subject and Topic variation filters, a Notes feed with a **Preview** toggle, popup search, and reader Settings.

## Use your own notes (recommended)

Clone this repository, open a terminal in its root (the directory containing
`hugo.toml`), and run Hugo v0.156.0 or later:

```bash
hugo server
```

Open the local URL printed by Hugo. Add your Markdown notes here:

```text
content/notes/
├── algebra/
│   └── matrices.md
└── physics/
    └── energy.md
```

Each folder directly under `content/notes/` becomes a Subject when it contains
published notes. No `_index.md` or Subject configuration is required. For example:

```toml
+++
title = "Matrices"
date = 2026-01-01T12:00:00Z
variation = "definition"
subjects = []
+++

Your note, including Markdown and math such as \(A x = b\).
```

The root configuration enables the same interface, math, Mermaid, writing blocks,
and Subject-independent Topic URLs as the demo. It does not load `exampleSite`
content or settings. Optional Subject titles and descriptions belong
in your own `data/subjects.toml`. Bibliography and image files referenced by your
notes must also be supplied in your site; demo files are not loaded automatically.

Use `hugo server -D` to include draft notes. For reliable Preview mode live previews,
use `hugo server -D --disableFastRender --ignoreCache --noHTTPCache --poll 700ms`.
Restart the server after adding, renaming, or removing a Subject folder.

Before publishing, set `baseURL` and `title` in root `hugo.toml`, then run `hugo`.
Generated output goes in `public/`; do not edit or commit that folder.
The launch commands need no shell scripts, Node.js, or Python.

## Run the included exampleSite

1. Extract the release archive, preserving the `dycoai/` folder.
2. In a terminal, go into **`dycoai/exampleSite/`**.
3. Run `hugo server -D --disableFastRender --ignoreCache --noHTTPCache --poll 700ms` using Hugo v0.156.0 or later.
4. Visit `http://localhost:1313/`.

**Live Markdown previews:** Start the server **once**, then leave it running while editing `exampleSite/content/notes/<subject>/*.md`. Saving a Note updates the individual Topic page and the homepage Preview mode preview (including edits within `{{< preview >}}`). `--ignoreCache` avoids stale build-cache entries; `--disableFastRender` ensures list and homepage pages rebuild when a child Note changes; `--noHTTPCache` avoids serving cached pages; `--poll 700ms` detects saves on filesystems where watcher events may be unreliable. The browser reloads via Hugo LiveReload. No restart is needed for normal Markdown edits or changing memberships among existing Subjects. After adding, renaming, or removing a Subject folder, restart Hugo once: the content adapter discovers the folder list on a full build. On large sites, polling can be removed when the native filesystem watcher works reliably.

**Preview rendering fix:** The `preview` shortcode no longer persists HTML through `Page.Store`; the feed extracts the authored region from the Note's current `.Content`. The Subject registry does not use `partialCached` to retain Page objects across rebuilds. This keeps scientific rendering unchanged.

`exampleSite/hugo.toml` sets `theme = "dycoai"` and `themesDir = "../.."`, so no themes directory copying is required for the supplied demo. Run from `exampleSite/` only when you want the bundled demo; run from the repository root for your own notes.

### Things to review locally

- **Homepage:** Subject and Topic variation filter pills narrow the shared Notes feed. Subject links on notes open their Subject pages.
- **Display modes:** The **Preview** toggle above the Notes feed is off for List mode and on for Preview mode. Both show the same Topics. The eye button on an individual list card opens only that note’s preview. The feed display preference is local to the browser.
- **Content rendering:** Preview mode renders a curated `preview` shortcode when present, or the entire Note body otherwise. No fake SVG or placeholder math is substituted in Hugo templates.
- **Scientific examples:** `notes/demo-of-linear-algebra-with-tables`, `notes/demo-of-prompt-engineering-with-pseudo-algorithm`, `notes/demo-of-prompt-engineering-with-mermaid`, `notes/demo-of-prompt-engineering-with-citations`, `notes/demo-of-prompt-engineering-with-math`.
- **Subject membership:** Open a Subject folder to browse its Topics; explicit additional Subjects share the same canonical Topic.
- **Related Topics:** Links preserve the canonical Topic URL.
- **Topic variation:** Each Note shows Definition, Procedure, Algorithm, Mechanism, Question, etc. The public site does not label it generically as "Note".

## Earlier maintenance fixes

- **Taxonomies:** Added `layouts/taxonomy.html` and `layouts/term.html`, using the same text-first DyCoAI layout. Hugo's built-in tags/categories can render their index and term pages.
- **Hugo API:** Replaced the deprecated `site.Data` access with `hugo.Data` for the global variation registry. **Requires Hugo 0.156.0 or newer.** Run `hugo version` to check.
- **Previews:** The `{{< preview >}}` shortcode now emits hidden HTML boundary elements, and the Preview mode feed extracts the currently rendered fragment from `.Content`. This avoids depending on HTML comments and avoids `Page.Store` persistence. Pre-existing notes keep the same shortcode syntax. If a boundary cannot be found, the build still warns and shows the entire note instead of hiding it.
- **Live editing:** Continue running `hugo server -D --disableFastRender --ignoreCache --noHTTPCache --poll 700ms` once. Editing Markdown does not require server restarts.

For a complete local runtime check, run `hugo --minify` and `python3 ../../dycoai-test/check_build.py` from `exampleSite`. In particular, the checker now validates that a known authored preview excludes prose written outside the preview shortcode.

## Subject folders and Topic front matter

Topics live in `content/notes/<subject>/`. The first folder below `notes/` automatically assigns the Subject. No `_index.md` files or `content/subjects/` folder are required. The theme's `content/_content.gotmpl` generates the Subject pages and the Subjects index; it is theme infrastructure, not a content file authors maintain.

```text
content/notes/
├── algebra/
├── linear-algebra/
└── prompt-engineering/
    └── structured-output-prompts-extract-valid-json.md
```

Create a Topic inside its Subject folder:

```toml
+++
title = "Structured Output Prompts: Extract Valid JSON"
description = "Extract fields while representing missing information explicitly."
date = 2026-11-18T12:00:00Z
topic_id = "structured-output-prompts-extract-valid-json"
variation = "example"
subjects = ["prompt-engineering", "linear-algebra"]
weight = 100
math = true
+++
```

The folder supplies `prompt-engineering` automatically. The `subjects` list adds memberships, and repeating the folder Subject is harmless. All migrated Topics explicitly name their own Subject as well, so their front matter is easy to inspect. `subjects = []` or omitting the field is valid for a Topic in a Subject folder. A flat Topic directly under `notes/` with no existing Subject assignments remains available in All Topics. Use a list even for a single Subject. Names such as `"Linear Algebra"` and IDs such as `"linear-algebra"` normalize to the same ID.

A Topic is stored once, appears under every assigned Subject, and is counted only once in All Topics. All memberships appear in its metadata and Subject links. Its folder Subject is the primary navigation context for Previous/Next. `curriculum_parent` and other parent-chain assignments are no longer used.

Create another Subject by adding a folder under `content/notes/` and a Topic inside it, then run a full build (or restart `hugo server`). Folder names containing spaces are supported; use `linear-algebra` for a portable spelling. Additional front matter memberships are active only when the corresponding Subject folder exists. Unknown, renamed, or removed Subject IDs are ignored without stopping the build; they become active if their folders are created later. Folder membership always applies, and the theme never rewrites note front matter. `topic_id` is recommended for related-topic links, and falls back to the file's base name when omitted. IDs and Topic URL slugs must be unique across Subject folders.

Optional `data/subjects.toml` entries provide Subject display names, descriptions, legacy weights, and optional URL redirects. They do not assign Topics. Subject weights do not determine feed-filter or Subjects overview ordering:

```toml
[prompt-engineering]
title = "Prompt Engineering"
description = "Writing, testing, and improving instructions for language models."
weight = 3
```

Subject pages use `/notes/<subject>/`. The existing `/subjects/` reader index remains available without any authored `content/subjects/` folder. Old Subject/group URLs redirect to the new Subject pages. Topic URLs remain `/notes/<slug>/` regardless of the folder, using `[permalinks.page] notes = "/notes/:slugorcontentbasename/"` in your site’s `hugo.toml` configuration. Moving a file changes its automatic Subject; any Subject explicitly listed in its front matter remains assigned until edited.

The example site supplies sample Topics and Subjects; its content and Subject metadata are separate from the root starter. Cross-Subject memberships belong in each Topic’s own `subjects` list.

Use `hugo new content notes/prompt-engineering/my-topic.md --kind notes` for a draft. The existing shell, typography, styles, reader settings, List and Preview modes, search, and scientific renderers are retained. Subject navigation is now simply Subject → Topic.

## Subject-page note lists

Each Subject page uses the same cards, List/Preview toggle, per-note Preview
button, metadata, and pagination as the homepage. Its collection is fixed to
notes belonging to that Subject, including notes whose containing folder is a
different Subject and which explicitly add this membership.

Subject filter pills show only memberships represented in that fixed collection;
their counts and Topic variation counts update together. Single selection,
Multi-select, and Loose/Exact matching use the homepage rules without adding
notes from outside the page’s Subject. Exact compares a note’s complete Subject
membership set. The Subject heading, description, and breadcrumbs remain above
the feed; the former expandable explorer and duplicate published-topic line
are not shown.

In Exact multi-select, unselected Subject counts show how many notes would match
after adding that Subject to the current selection. Zero-result additions are
disabled; selected Subjects remain removable and show the current exact result
count. The All pill clears the Subject selection and shows the available pool.
Exact stays selected and enabled even when results become empty; it never
switches to Loose automatically. These rules also apply to the homepage.

## Subject and Topic filter ordering

All remains first. Other filter pills use descending note counts, with displayed
names in alphabetical order when counts are equal. Homepage counts use the full
published feed; Subject-page counts use that Subject’s full collection. A note
with multiple memberships or variations counts once toward each assigned value.
Initially empty subjects and variations are omitted. Options that become empty
after filtering remain visible but disabled, and selected options stay removable.

Search ordering uses the complete query result set, including unloaded notes.
The order refreshes when the base result set changes (query, scope, or instruction
inclusion), and stays stable while selecting Subject/Topic filters or toggling
Preview. Feed order is fixed for the page’s collection while filtering/paginating.
In Exact mode, displayed counts still predict adding a Subject; those changing
numbers never rearrange the pills. No stored weight field is needed for these
filter lists or the Subjects overview.

The homepage, individual Subject feeds, and Subjects overview use the shared
`layouts/_partials/subjects/display-list.html` partial for initial Subject counts,
visibility, and ordering. It omits Subjects with no notes in the supplied collection,
sorts by note count descending, and breaks ties alphabetically. The homepage and
Subjects overview use all notes; individual Subject feeds use their scoped notes.
Feed pills receive their baseline counts from this partial; browser-side counts
only recalculate for active cross-filters or Exact predictions.
The partial's `$hideEmpty` and `$sortByCountDescending` values are the single place
to change these rules. Subject weights remain stored for compatibility but do not
control these displays. Search filters remain scoped to their query results.

## Popup search

Click the magnifying glass in the current header, or press Ctrl/⌘ K, to search
all published Topics from any page. The two-position scope toggle uses **Full text** on the left (default)
and **Titles only** on the right. Click it or press Space/Enter to switch. Both use
case-insensitive literal matching: every whitespace-separated term must occur
in the selected scope. Search is independent of the underlying feed filters.

Search starts in List mode: matching note titles and a short excerpt around the
first matching term in the main content. Mathematical expressions in List
excerpts are typeset and kept complete at excerpt boundaries. Title-only matches have no content
excerpt. In **Titles only** scope, List mode shows titles and metadata; Preview shows the
complete content of those same title-matched notes without changing the result set.
The **Preview** switch displays the existing rich search previews;
switching preserves the query, result count and number of loaded notes. Before
typing, recently published notes show their primary Subject as a prefix,
additional Subjects on an “Also in” line, and variation labels after the title,
without content excerpts in either mode. The containing folder supplies the
primary Subject; flat notes use their first valid membership when available.
The same labels accompany matching results in Full text and Titles only, in both
List and Preview. They are informational and do not expand the selected search
scope; Titles only omits body excerpts in List mode. Metadata uses the feed's Subject/variation styles. Recent-note and matching-result titles both use Georgia at 22px on desktop
and 19.8px on mobile (up to 600px) at the default 100% interface setting.

The **Task instructions** switch sits before Preview and is off by default.
In Full text, Off excludes Task Instruction blocks from matching, excerpts, and
previews; On includes them. In Titles only, matching always uses titles alone,
and the same switch controls instruction-block visibility when Preview is on.
Titles-only List mode disables the switch and displays it as off while keeping
its chosen value for restoration when Preview is enabled or Full text is selected.
Switching search scope never bypasses that preference. Writing-block headings
remain part of their blocks; hiding instructions hides their headings too.
Original note content is unchanged.

The count appears in a muted, theme-aware message area inside the search field,
wrapping below the input on narrow screens. With an empty query it reads
“10 of 15 recently published notes” (using actual counts), without a separate
recent-notes heading. Search-result count messages are unchanged. The toolbar groups its controls under **SEARCH** and **DISPLAY** labels. Subject and Topic variation pills below the toolbar come from
the entire query result set, including unloaded notes. Choose one Subject and
one variation to narrow results; clicking a selected pill or its All pill clears
that facet. Counts reflect the other active facet; unavailable combinations are
disabled. Changing the query, search scope or Task instructions option resets
these facets. Preview changes retain them. Pill labels use 12.1px interface text at the default 100%,
with 11px counts and the same responsive heights as toolbar switches.
The Subject and Topic filter area stays below the search controls while results
scroll independently. Complete groups share a row when their natural widths fit;
otherwise they use separate rows without shrinking labels or pills. Group labels
use the main theme text color. The filter area has a bounded, separately scrollable
height on small popups so results and the footer remain accessible.
Scope selection and option switches have the same visible
height; touch layouts retain 44px controls. The popup counts matching notes once, initially shows 10 notes, and adds 10
with **Load more**. In Full text Preview, each note initially shows at most two matching content
blocks; **Show more matching blocks** expands the remainder without changing
the note count. Ordinary prose excerpts may be shortened, while equations,
algorithms, Mermaid diagrams, tables and code blocks remain complete. Matched
text is highlighted after scientific rendering. Results show original note
content without added block-type or expression annotations. Click a title to open its note; Escape or
clicking outside closes the popup and returns focus to its opener.

`search-index.json` contains full rendered published note content, including
content outside authored preview boundaries. It is generated by the SearchIndex
home output configured in `hugo.toml`; retain that output when customizing the
site's home outputs. The index is fetched once per page on first search.
Existing `?q=` links open the popup with that query. Scientific blocks use the
same CDN libraries as note pages, with source retained if rendering is unavailable.

The bottom-right corner alone resizes the search console on desktop. Width and
height are bounded by the available viewport with 16px margins; minimum sizing
is 560 × 360px when the viewport permits. The input and controls stay visible
while results scroll. Reset size restores the responsive default, and custom
sizing is retained only while the current page remains open. Smaller windows
clamp the size automatically. Manual resizing is disabled on narrow/touch
layouts. Resizing does not change query, scope, filters or Preview mode.

All note previews place Subject memberships, Topic variations, publication date,
and estimated reading time above the title, followed by note content. This header
is shared by individual inline previews and feed Preview mode on home/Subject
pages; search Preview uses the same metadata order. Collapsed list cards keep
their existing metadata placement. Search List mode and recently published notes
keep their existing compact title/metadata presentation.

Search Preview uses the homepage note-preview font setting, line spacing, note
surface, and original writing-block styles. Search-specific bordered wrappers
are not added around blocks. Expanding matching passages appends them to the
same preview surface. The preview width follows the resizable popup; compact
writing-block layout responds to the available popup width.

The search toolbar (scope, Task instructions, and Preview) appears only when the
query contains non-whitespace text, including when that query has no matches.
Clearing the query hides the toolbar without resetting its selected options.
Subject and Topic filters remain available for recently published notes.

## Scientific rendering fidelity

DyCoAI retains the supplied DyCoAI scientific renderer files for MathJax 4, Markdown and academic tables, pseudocode.js + KaTeX, Mermaid 11, BibTeX/citation-js, science shortcodes and note previews. The original renderer CSS files, `scientific-rendering.js`, `references.js`, shortcodes, and code-block renderers retain their original rendering behavior, with internal namespace identifiers standardized to `dycoai-`. Mermaid also supports late-injected search results and re-renders when appearance or Preview mode changes. The new shell CSS is separate and only establishes appropriate width, overflow and light/dark variables around the scientific content.

**Note:** The scientific JavaScript libraries are referenced from public CDNs, matching the supplied theme. A browser needs network access for MathJax, Mermaid, pseudocode.js, and citation-js to render interactively.

## Validation

Optional development tools live in the sibling `../dycoai-test/` folder, outside the theme package. They require Python 3.11+, Node.js, and Hugo as applicable; normal theme use requires no Python or Node.js.

Run `python3 ../dycoai-test/check-subjects.py` (Python 3.11+) from the theme root for isolated Subject membership tests, and `node ../dycoai-test/check-search.cjs` for search matching. `node ../dycoai-test/check-search-browser.cjs` exercises the full popup in an isolated build with Playwright. The Subject test builds temporary sites and leaves example content untouched.

From `exampleSite` run:

```bash
python3 ../../dycoai-test/validate.py
hugo --minify
python3 ../../dycoai-test/check_build.py
```

The Python validator checks unique IDs, group ancestry, variations, references and scientific example coverage. The output checker expects Hugo to have built `public/`.

## Writing blocks

Editor-style tags can be pasted directly into Markdown. Put opening and closing
markers on their own lines, outside code fences. Standard text remains ordinary
unboxed prose; all other types have a title and icon.

```markdown
[standard-text]
Ordinary text with inline math \(\sqrt[n]{a}\).
[/standard-text]

[task-instruction]
Explain the expression.
[/task-instruction]

[llm-response]
A response with **Markdown**, lists, tables, and math.
[/llm-response]

[learning-note title="Lessons learned"]
Your interpretation or practical suggestion.
[/learning-note]

[learning-summary]
The key conclusions.
[/learning-summary]
```

Default types: `standard-text`, `task-instruction`,
`llm-response`, `learning-note`, and `learning-summary`. `task-instruction`
uses the instruction style with the default title “Task Instruction”. Optional
`title="..."` changes the heading. Blocks may repeat, but should not nest.
Leave blank lines around Markdown lists, tables, headings, and display equations
as usual. Math requires the existing MathJax setting and Goldmark passthrough
configuration in root `hugo.toml` (also supplied in `exampleSite/hugo.toml`).

Native Hugo shortcodes use the same components:

```go-html-template
{{< learning-note title="How to refine an instruction" >}}
Use **Markdown** and \(n \geq 2\) here.
{{< /learning-note >}}
```

Writing-block styles live in `assets/css/renderers/writing-blocks.css`; the
shared component is `layouts/_partials/blocks/writing.html`. Editor tags are
converted from rendered Markdown by `blocks/render-writing.html`, preserving
existing math, render hooks and selected previews. Literal tags in fenced code
examples remain code. On small screens, boxes expand to the available width.


## Mermaid layout refinements

**Compact settings:** `assets/js/renderers/mermaid.js` contains the labeled
`MERMAID COMPACT LAYOUT SETTINGS` section. Each diagram family has its own settings:
flowchart node/rank gaps and padding; sequence participant/message spacing; class
and ER gaps; Gantt row heights and gaps. Keep authored directions, labels, edges,
font sizes, and text alignment intact when refining these values.

**Surrounding whitespace:** `assets/css/renderers/mermaid.css` owns diagram margins,
canvas padding, and scoped HTML-label paragraph styles. The label rules prevent
article paragraph margins from inflating or clipping measured box text. Rendering
waits for fonts before Mermaid measures labels. Small diagrams retain native size;
wide diagrams scroll rather than shrinking labels to unreadable sizes.

After a refinement, review flowcharts (including diamonds and long multi-line
labels), sequences, classes, ER diagrams, and Gantt charts on the live server in
light and dark appearances and at narrow note widths. Check label containment,
node separation, arrowheads, centered flowchart labels and participant names, and
native alignment of class members/ER attributes. Start the example with
`hugo server -D --disableFastRender --ignoreCache --noHTTPCache --poll 700ms --port 57843` to avoid stale partial rebuilds. The workshop note is a
useful existing flowchart regression case. No note-source edits are required.


Reusable Mermaid review fixture: `../dycoai-test/fixtures/mermaid-layout-verification.md`.
To repeat the live layout checks from the theme directory, copy this file into
`exampleSite/content/notes/`, open `/notes/mermaid-layout-verification/` on your
local server, and remove the copied content file after reviewing it. It contains
all five configured diagram families plus a long, multi-line flowchart label
case. The fixture stays outside the published Subjects by default.

The Gantt preset deliberately retains an 8px row gap: a tighter 3px gap made an
outside task label overlap the bottom date axis in the live six-task test.
Native SVG width/height are enforced after rendering because some families emit
`width="100%"` even with `useMaxWidth:false`; this prevents unreadably small text
in narrow notes. Preserve these safeguards when refining the spacing values.

The published regression gallery is
`exampleSite/content/notes/prompt-engineering/mermaid-rendering-test-published-examples-and-common-diagram-types.md`.
Open `/notes/mermaid-rendering-test-published-examples-and-common-diagram-types/`.
It links the originating published notes and pairs 14 cases outside and inside
writing blocks (28 diagrams): flowcharts, sequence, class, ER, state, Gantt, pie,
mindmap, timeline, Git graph, journey, and long multi-line flowchart labels.
Standard Text intentionally has no visible box.

The gallery was checked in both appearances at 1440×900, 1366×1024, 1024×1366,
768×1024, 430×932, 360×800, and 320×568 browser viewports. These are responsive
browser checks, not physical-device certification. Use the read-only browser
function in `../dycoai-test/mermaid-layout-audit.js` for repeatable geometry checks,
then visually inspect colors and routing. Check pie label contrast against each
slice and mindmap labels against each node: their fills can differ from the
surrounding canvas. The renderer selects black or white ink for these labels;
dark-mode pie fills and mindmap edges retain visible separation. Journey HTML
labels wrap within their native boxes through scoped renderer CSS.

## Reader Settings

Open Settings from the top navigation. The right-side drawer has four categories:

- **Appearance:** Website background (White, Light Grey, Warm), Note background
  (White, Warm, Sepia), and Sticky or Static header behavior. White website and
  note backgrounds and a Static header are the defaults. The separate header
  light/dark button remains available.
- **Typography:** Interface font size (90–120%, default 100%), Note font family
  (Georgia, Sans-serif, Cambria Math), and Note font size (14–24px, default 17px).
  The new 100% baseline matches the former 110% appearance, preserving fractional
  pixel sizes. Presets are 90%, 100% (Default), 110%, and 120%. Their scale factors
  are 0.99, 1.10, 1.21, and 1.32 relative to the original scale. Existing saved
  percentage choices remain respected. Interface size scales interface text; Note font size controls note prose and
  its proportional headings separately. Font availability depends on the device.
- **Layout:** Note width and Page width, each 60–100% in 1% steps, default 100%.
  Note width is available on individual Topic pages. Page width adapts to the
  available browser space and uses full width on screens up to 700px without
  overwriting the saved desktop choice. Presets provide common widths.
- **Information:** Topics per page and the read-only Theme release value.
  The release comes from `theme.toml` during builds; restart a running Hugo
  server after changing that file. Subject hierarchy controls are not present.

**Reset this category** restores only the active category’s defaults.
**Reset all settings** restores all four Settings categories, including widths,
font sizes, and the Topics per page override. Neither action changes the separate
header light/dark selection or search preferences. Reading preferences are stored
in the browser under `dycoai-reading`; the page-size override uses
`dycoai-topics-per-page`. These choices do not change site configuration files.

## Topic variation names and favicon

Edit `label` values in root `data/topic_variations.toml` to rename variations.
Keep IDs unchanged to preserve existing note assignments. The file defines the available names and IDs; pill ordering follows counts
rather than entry order. The demo has its own `exampleSite/data/topic_variations.toml` override;
changing that file does not change the root starter’s variation names.

The italic Georgia **d.** favicon is supplied in `static/icons/` as SVG, ICO,
32px PNG, and a 180px Apple touch icon. The page head links these files using
site-subpath-aware URLs. A hash of the SVG versions the icon URLs to refresh
browser caches when the mark changes. The SVG contains outlines and needs no
installed font to display.

The supported organization is Subject → Topic. Membership comes from each Topic’s Subject folder and its own `subjects` front matter. Intermediate curriculum groups and `curriculum_*` fields are retired.

## Reveal on localhost from DyCoWrite

The theme generates `/reveal/` and `/reveal/urls.json` during each build. The dictionary maps each published Topic’s `.File.Path` to its actual `.RelPermalink`, respecting Hugo permalink settings, `slug`, `url`, and site subpaths. DyCoWrite opens the resolver with `?source=<workspace-file-path>`; the resolver matches path segments uniquely and redirects on the same local origin. Unknown or ambiguous files display a message. Restart an existing Hugo server once after installing this feature so it discovers the resolver page.


## Data-driven writing blocks

Writing-block definitions now live in **`data/writing_blocks.toml`**. Existing layouts, controls, Markdown handling, and the five default block appearances are retained. New block types use the same rendering path as the defaults.

Each `[[blocks]]` entry has a `heading`. Hugo derives its canonical ID with `urlize`: **Task Instruction → `task-instruction`**, **Research Summary → `research-summary`**. The result must contain lowercase ASCII words separated by hyphens and start with a letter. Do not specify an independent `id`. Duplicate IDs/aliases stop the build. Changing a configured heading changes its canonical ID, so use the new ID in notes or add the previous spelling to `aliases` when needed. The per-note `title="…"` attribute changes only that instance's visible heading, not its ID.

To customize the site without editing the theme, copy the complete `data/writing_blocks.toml` into the site's own `data/` directory and edit that copy. The site's `blocks` array replaces the theme's array. To add a block, append an entry to that file; do not edit renderer templates or CSS selectors:

```toml
[[blocks]]
heading = "Research Summary"
icon = "book-open"
style = "note"
width = 100
align = "left"
background = "#f0f8f0"
border = "#228844"
heading_color = "#116633"
text_color = "#111111"
dark_background = "#182b1d"
dark_border = "#446b50"
dark_heading_color = "#aaddbb"
dark_text_color = "#e6eae2"
radius = 12
padding = 24
```

Then use either form, without creating a new named shortcode template:

```markdown
[research-summary title="Research Summary - experiment"]
Your content here.
[/research-summary]
```

```go-html-template
{{< writing-block kind="research-summary" title="Research Summary - experiment" >}}
Your content here.
{{< /writing-block >}}
```

Existing named native Hugo shortcodes remain available. Hugo resolves native shortcode names from template filenames, so arbitrary new IDs should use the generic `writing-block` form above rather than assuming a new named template exists.

| Field | Meaning |
|---|---|
| `heading` | Default displayed heading and source of the canonical shortcode ID. |
| `aliases` | Optional additional IDs that resolve to this definition. |
| `style` | `plain` for unboxed content, `panel` for a bordered box, or `note` for a left accent rule. |
| `icon` | `none`, `message-circle`, `bot`, `sliders-horizontal`, or `book-open`. |
| `width` | Desktop width as a percentage, from 1 to 100; defaults to 100. |
| `align` | `left`, `right`, or `center`; defaults to left. |
| `radius` | Corner radius in pixels, from 0 to 100; defaults to 12. |
| `padding` | Horizontal desktop padding in pixels, from 0 to 100; defaults to 24. Vertical desktop padding remains 20px. |
| `background`, `border`, `heading_color`, `text_color` | Optional light-mode colors, as six-digit hex values. |
| `dark_background`, `dark_border`, `dark_heading_color`, `dark_text_color` | Optional dark-mode colors, as six-digit hex values. |

The existing mobile layout remains full-width with 16px padding. Configuration is validated during builds. The registry partial supplies CSS variables to a generic stylesheet, so adding an ID needs no ID-specific CSS. Literal tags in code fences remain literal, plain blocks remain unboxed, and title overrides, Markdown, scientific rendering, and preview markers follow their existing paths.

Run `python3 ../dycoai-test/check-writing-blocks.py` for isolated configuration, alias, native-shortcode, Markdown and validation checks.

## Internal terminology

Theme-owned identifiers use `DyCoAI`/`dycoai-`. Topic variations use the `topic-variation` CSS class and `data/topic_variations.toml`; the front matter key remains `variation`. Development-era reader preference keys are copied to the DyCoAI namespace before initial rendering, without replacing newer settings. Run `node ../dycoai-test/check-terminology.cjs` to verify preference migration.

## DyCoWrite front matter defaults

`data/note_front_matter.toml` holds the default front matter inserted into notes by DyCoWrite. `timezone` sets the UTC offset, and `template` contains the complete front matter text (including its TOML or YAML delimiters). `{{filename}}` and `{{timestamp}}` are filled by DyCoWrite at insertion time. Options → Front matter can remember and edit this file directly. Changing it does not rewrite existing notes or alter how Hugo renders their metadata. The existing Hugo archetype and site interface are unchanged.

### Renderer JavaScript organization

Rendering enhancements live in `assets/js/renderers/`: `mermaid.js`, `scientific-rendering.js`, `references.js`, and `code-controls.js`. General navigation and reading preferences remain in `assets/js/`. Script paths are registered in `layouts/_partials/site/scripts.html`.

### Topics per page

The default is configured once in `hugo.toml`:

```toml
[params.feed]
  topicsPerPage = 5
```

The example site inherits this default. Settings → Information → Topics per page
lets readers choose a browser-specific override or restore the site default.
Changing the size returns to page 1 and preserves the current subject and variation
filters. List and Preview views share the same filtered pages. JavaScript paginates
the complete collection; Hugo-generated page links remain available without
JavaScript using the configured default. The old `initialItems` setting is unused.
