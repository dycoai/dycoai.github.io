Browser rendering dependencies, pinned for local delivery.

- MathJax 4.1.1 and New Computer Modern font 4.1.3 (Apache-2.0)
- KaTeX 0.16.11, pseudocode 2.4.0, citation-js 0.6.9 (MIT)

These files are copied from npm packages. Each directory retains the package metadata and license. Refresh with `python3 scripts/vendor-renderers.py`; exact versions and transitive dependencies are recorded in `tools/renderers/package-lock.json`. Normal Hugo startup and deployment do not require npm or an external CDN for these runtimes. Mermaid keeps its existing conditional loader.

The vendoring script removes pseudocode's redundant remote KaTeX CSS import;
the page already loads the pinned local KaTeX stylesheet. Other CSS rules are unchanged.
