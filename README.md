# DyCoAI.com | Learning Math for AI

https://www.dycoai.com/

Run the local site with `python3 scripts/hugo.py server --port 1313 --buildFuture`.
Build for publication with `python3 scripts/hugo.py --gc --minify` (the deployment
workflow already uses this launcher). The launcher keeps the timezone settings
and generates the divided static search resources after Hugo renders the notes.
During local serving it also refreshes them when the rendered search data changes.
Use the launcher rather than bare `hugo` so new notes are included in search.

Search loads a small manifest and note catalogue first, then the required search
partitions and individual note bodies as needed. Generated files live under
`static/static-search/` and `public/static-search/`; they are build output and
should not be committed. The full `search-index.json` remains an input for the
build process; the browser does not download it. Broad full-text queries can
still load many partitions, and integrated reading formats all matching notes.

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
