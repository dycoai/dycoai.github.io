+++
title = "Note Front Matter Reference"
description = "Current note metadata in DyCoAI and DyCoWrite, with defaults and publication behavior for review."
date = 2026-11-26T09:00:00+08:00
draft = false
type = "notes"
topic_id = "note-front-matter-reference"
variation = "explanation"
subjects = []
weight = 100
math = true
related_topics = ["demo-algebra-citations"]
summary = "A reference for reviewing the metadata needed to publish and manage notes."
slug = "note-front-matter-reference"
url = "/notes/note-front-matter-reference/"
aliases = ["/notes/front-matter-parameters/"]
+++




## Purpose and scope

This note is itself the complete front matter example: inspect the metadata above in the Editor. It includes all 11 fields explicitly defined in the current note archetype or note examples, plus four Hugo fields supported by the existing template and routing behavior. These fields are not all required together.

Reviewed on 26 November 2026 against the installed extension and theme source. This is an inventory of the current implementation, not an exhaustive list of every front matter field Hugo can accept. No new metadata behavior has been implemented.

This reference has `draft = true` so you can review it before publication. The extension can open and preview drafts; a normal Hugo build excludes them. Use a draft-enabled build to inspect the site rendering, or change `draft` to `false` when ready to publish.

## Fields currently defined for notes

| Parameter | Example / type | Current function and omission behavior |
|---|---|---|
| `title` | `"Note Front Matter Reference"` — string | Human-readable note heading, list title, and title search value. The extension previews and searches this field. Independent of the filename and `topic_id`. Provide an explicit title for predictable display. |
| `description` | `"A concise explanation…"` — string | Subtitle below the site note heading, list/card description, and HTML description metadata. The extension renderer reads it, although the current preview file bar removes its description paragraph. Lists fall back to `.Summary` if it is absent or empty. Optional. |
| `date` | `2026-11-26T09:00:00+08:00` — TOML datetime | Supplies Hugo's note date. The homepage sorts newest first by default, so this affects ordering; site configuration can instead select weight or title ordering. No date is displayed by the current note reader template. Future-dated content may be excluded by a normal Hugo build. Explicit dates avoid dependence on Hugo's configured date fallbacks. |
| `draft` | `true` / `false` — boolean | Publication gate handled by Hugo. `true` excludes the note from normal builds; draft-enabled builds include it. The notes archetype starts at `true`; omitting it normally makes a note non-draft. The extension does not enforce publication state. |
| `type` | `"notes"` — string | Selects the Hugo content type and its templates. For ordinary files under `content/notes/`, the section already supplies the usual notes type, so the explicit value is generally redundant. Do not use it as a topic category: use `variation`. |
| `topic_id` | `"note-front-matter-reference"` — string | Stable key for the theme's topic registry, related-topic links, and explorer data. Falls back to the file's content base name if missing or empty. Duplicate effective IDs stop the build. Keep an explicit ID stable when renaming a file. This ID does not set the URL. |
| `variation` | `"explanation"` — string | Topic kind displayed in labels and included in feed metadata. Known IDs resolve to configured labels; unknown values are humanized. Missing values produce no useful kind label. Recommended for consistent categorization; not a publication gate. |
| `subjects` | `["algebra", "linear-algebra"]` — array of strings | Adds Subject memberships to the automatic membership from the first folder below `notes/`. Names are trimmed and normalized to IDs. Only existing Subject IDs become active; unknown IDs are ignored. Omit it or use `[]` if folder membership is enough. A scalar, empty entry, or non-string entry causes a build error. |
| `weight` | `100` — integer | Orders topics in Subject navigation and explorer data; lower values come first under normal weight sorting. Also affects the homepage when `params.home.topicSort` is `"weight"`. The archetype explicitly uses 100; omitting it leaves Hugo's default weight rather than automatically inheriting 100. Optional. |
| `math` | `true` / `false` — boolean | Overrides the site's math setting for that page, controlling whether the theme loads MathJax. If omitted, inherits `params.math.enabled`. This does not control Mermaid. The extension preview does not consult this front matter field, so preview math is not proof of the page's site setting. |
| `related_topics` | `["demo-algebra-citations"]` — array of topic IDs | Adds a Related Topics section below the note, resolving each value against the effective `topic_id` registry. Unresolved IDs produce no related link. Directional: a link from A to B does not automatically create B to A. Omit it or use `[]` when unnecessary. |

For this reference, `reference` is the automatic Subject because the file lives in `content/notes/reference/`. Deeper folders do not create additional automatic Subjects: `content/notes/algebra/equations/example.md` still belongs automatically to `algebra`.

### Available variation IDs

`definition`, `procedure`, `algorithm`, `mechanism`, `question`, `explanation`, `example`, `pattern`, `theorem`, `proof`.

These come from `data/topic_variations.toml`. A site's data file can override the theme's list.

## Additional Hugo fields connected to the current implementation

These are not new custom note parameters. They are Hugo fields consumed through existing page properties or routing. They are included in this note's example to make URL and summary choices reviewable.

| Parameter | Example / type | Current function and omission behavior |
|---|---|---|
| `summary` | `"A short list description…"` — string | Supplies an explicit Hugo summary. Current topic lists prefer `description`, then `.Summary`, so a nonempty description hides this field's effect there. If neither is supplied, Hugo derives a summary from the body. The extension does not use this field for its preview header. |
| `slug` | `"note-front-matter-reference"` — string | Sets the URL name under the example site's `/notes/:slugorcontentbasename/` permalink rule. Without it, the content base name supplies that URL component. Useful for keeping a public URL stable while renaming a file. Does not change `topic_id`. |
| `url` | `"/notes/note-front-matter-reference/"` — string | Explicitly overrides the note's destination URL. The local Reveal resolver uses Hugo's actual resulting permalink, including this override. Normally omit it and let the permalink rule plus optional `slug` determine the route. When both are set, the explicit URL determines the destination. |
| `aliases` | `["/notes/front-matter-parameters/"]` — array of URL paths | Hugo generates redirect pages from these old paths to the note's current URL. Useful after changing a published URL. This field is used for generated Subject redirects in the theme; it is a Hugo capability rather than a custom note feature. Optional. |

The example intentionally includes both `description` and `summary`, and both `slug` and `url`, to expose all choices. An ordinary note generally needs only one description strategy and one URL strategy. Do not copy placeholder related IDs or redirect paths into every note.

## What the extension currently does

The front matter parser accepts TOML (`+++`) and YAML (`---`) and preserves the original metadata when saving. The rendering code explicitly reads `title` and `description`; title search also reads `title`. Other metadata is preserved rather than managed as publishing controls.

The editable filename in the Editor file bar renames the disk file. It does not edit front matter `title`, `topic_id`, `slug`, or `url`. Without explicit `topic_id` and `slug`, renaming a file can therefore change both its fallback topic ID and its public URL. Moving between Subject folders changes automatic membership, while explicitly listed `subjects` remain assigned.

## Fields and settings outside this note schema

| Item | Current status |
|---|---|
| `subject_id` | Generated for Subject pages by `content/_content.gotmpl`. Templates consume it, but it is not an ordinary note field. Adding it to a note can make the page participate in Subject discovery; do not add it as note metadata. |
| `layout = "subject"` | Generated Subject-page template selection, not part of the notes archetype. Ordinary notes use the notes single template. |
| `curriculum_*` | Explicitly retired in `README.md`; not current note-management controls. |
| `sitemap` on the generated Reveal page | Infrastructure metadata, not a defined note field in this theme. |
| `params.home`, `params.feed`, `params.math`, `params.mermaid` | Site configuration in `hugo.toml`, not note front matter. Only page-level `math` has a corresponding override implemented here. |
| `preview`, bibliography source, writing-block attributes | Content shortcodes or markup attributes, not note front matter fields. |
| `tags`, `categories`, `author`, `status`, `review_date`, `lastmod`, `publishDate`, `expiryDate` | Not defined by the inspected note archetype/examples or consumed as custom note features here. Some names have built-in Hugo meaning; others would require new implementation. They are excluded from the current-schema example. |

## Review priorities for a larger note collection

1. Decide whether `topic_id` should always be explicit so file renaming cannot break related-topic references.
2. Decide whether public URLs should always have an explicit `slug`, and how old URLs receive aliases.
3. Decide whether `draft` alone is enough, or whether editorial status and review tracking need new fields and visible controls.
4. Decide whether folder membership plus `subjects` and `variation` is enough for discovery at scale.
5. Decide whether `description` and `summary` should remain separate or have one documented authoring convention.
6. Decide whether dates represent original creation or publication, and whether update/review dates need separate behavior.

These are review questions, not newly supported parameters. Your evaluation can determine which fields to retain, simplify, or implement next.

## Source locations

Paths below are relative to the inspected repositories.

| Repository | Source | Evidence |
|---|---|---|
| Extension `extension-dycowrite` | `dycowrite/rendering/preview.js` | TOML/YAML parsing and preview use of title/description. |
| Extension `extension-dycowrite` | `dycowrite/app.js` | Front matter title search; disk filename renaming. |
| Theme `dycoai` | `archetypes/notes.md` | Default note fields and authoring guidance. |
| Theme `dycoai` | `exampleSite/content/notes/` | Additional examples defining description and related topics. |
| Theme `dycoai` | `layouts/_partials/subjects/registry.html` | Effective topic IDs, membership registry, duplicate-ID and URL checks. |
| Theme `dycoai` | `layouts/_partials/subjects/ids.html` | Folder membership, normalization, and subjects validation. |
| Theme `dycoai` | `layouts/notes/single.html` | Title, description, related topics, weight-based sibling navigation. |
| Theme `dycoai` | `layouts/_partials/notes/card.html`, `compact.html`, `content.html` | Description/summary fallback and variation metadata. |
| Theme `dycoai` | `layouts/_partials/notes/variation.html`, `data/topic_variations.toml` | Variation labels and current IDs. |
| Theme `dycoai` | `layouts/_partials/site/head.html`, `layouts/home.html` | Page math override, HTML description, and homepage sorting. |
| Theme `dycoai` | `content/_content.gotmpl` | Generated Subjects and infrastructure fields. |
| Theme `dycoai` | `exampleSite/hugo.toml`, `README.md`, `layouts/reveal/single.html` | Permalink convention, documented URL resolution, and organization rules. |
