# DyCoAI.com | Learning Math for AI

https://www.dycoai.com/

Run the local site with `python3 scripts/hugo.py server --port 1313 --buildFuture`.
Build for publication with `python3 scripts/hugo.py --gc --minify` (the deployment
workflow already uses this launcher). The launcher keeps the timezone settings
and generates the divided static search resources after Hugo renders the notes.
During local serving it also refreshes them when the rendered search data changes.
Use the launcher rather than bare `hugo` so new notes are included in search.

Feeds include a small metadata catalogue and ten static fallback notes per
page. The browser loads the existing card markup only for the selected page,
reuses loaded cards, and keeps filtering and the fixed ten-note pages unchanged.

Search loads a small manifest and note catalogue first, then the required search
partitions and individual note bodies as needed. Generated files live under
`public/static-search/`; the launcher writes directly to the destination so
generated search files do not trigger another Hugo rebuild. These files and
`public/feed-notes/` are build output and should not be committed. The full `search-index.json` remains an input for the
build process; the browser does not download it. Broad full-text queries can
still load many partitions, and integrated reading formats all matching notes.

MathJax, its fonts, KaTeX, pseudocode and citation-js are served from the pinned
files in `static/vendor/`. Normal startup and deployment need no npm install.
To refresh those assets, run `python3 scripts/vendor-renderers.py`; versions
are locked in `tools/renderers/package-lock.json`.

[![DyCoAI subjects](docs/images/subject-cards.png)](https://www.dycoai.com/subjects/)

| Subject | URL |
| --- | --- |
| Algebra | [https://www.dycoai.com/notes/algebra/](https://www.dycoai.com/notes/algebra/) |
| Precalculus | [https://www.dycoai.com/notes/precalculus/](https://www.dycoai.com/notes/precalculus/) |
| Geometry | [https://www.dycoai.com/notes/geometry/](https://www.dycoai.com/notes/geometry/) |
| Mathematical Notation | [https://www.dycoai.com/notes/mathematical-notation/](https://www.dycoai.com/notes/mathematical-notation/) |
| Linear Algebra | [https://www.dycoai.com/notes/linear-algebra/](https://www.dycoai.com/notes/linear-algebra/) |
| Discrete Mathematics | [https://www.dycoai.com/notes/discrete-mathematics/](https://www.dycoai.com/notes/discrete-mathematics/) |
| Calculus | [https://www.dycoai.com/notes/calculus/](https://www.dycoai.com/notes/calculus/) |
| Probability | [https://www.dycoai.com/notes/probability/](https://www.dycoai.com/notes/probability/) |
| Statistics | [https://www.dycoai.com/notes/statistics/](https://www.dycoai.com/notes/statistics/) |

Copyright © 2026 DyCoAI. All Rights Reserved.
