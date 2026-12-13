# Source attribution

DyCoAI preserves the scientific rendering code and scientific example Markdown from the user-supplied DyCoAI theme archive.

Original scientific renderer CSS files under `assets/css/renderers/`, Hugo shortcodes and Markdown code render hooks were copied from DyCoAI. `assets/js/renderers/references.js` retains its rendering logic; internal namespace identifiers now use `dycoai-`. `assets/js/renderers/mermaid.js` has one additional event listener so charts can refresh after switching Note display mode.

The public homepage shell, subject cards, note feed and responsive navigation follow the approved text-first interface instead of the previous DyCoAI layout.

Example notes marked with `original_demo_source` reproduce their source Markdown content from the original `exampleSite/content/notes/` unchanged, with Subject memberships in front matter.
