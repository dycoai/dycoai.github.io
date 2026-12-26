# Localhost performance refinement

The refinement changes feed delivery, dependency hosting and the local build/search workflow. Note source files, theme CSS, interface templates, reader controls, page-size choices and note order were preserved. Nothing was published or benchmarked on www.dycoai.com. Localhost:1313 remains available.

## Measured speed gains

The unchanged baseline was commit `8da4e29`, run with the normal launcher in an isolated checkout on localhost:18331. The refined working site used the same launcher flags on localhost:1313. Both contained the same 435 notes and used `--buildFuture`, with Git information enabled. Browser measurements used fresh headless Chrome contexts on this machine.

| Measurement | Before | After |
| --- | ---: | ---: |
| Hugo startup build | 111.543 s | 6.476 s |
| Refined launcher to first successful homepage HTTP response | — | 6.742 s |
| Fresh homepage, document load | 4.957 s | 0.246 s |
| Fresh homepage, loaded cards and summaries ready | 4.976 s | 0.419 s |
| Fresh Vertical Coordinate note, document load | 4.307 s | 0.237 s |
| Fresh Vertical Coordinate note, math ready | 4.803 s | 0.434 s |
| Homepage HTML | 7,820,798 bytes | 236,750 bytes |
| Homepage DOM elements after initialization | 45,832 | 1,620 |
| Returning to an already loaded page, median | 64.9 ms | 32.5 ms |
| Repeated algebra filter, median | 64.9 ms | 32.3 ms |

Cold page results are medians of three fresh browser contexts. Pagination and repeated filtering used ten repetitions. Small differences are affected by browser frame scheduling. These are measurements on this machine, not promises for every note, machine or future publication.

## Measured trade-offs

| Interaction | Before | After | Additional wait |
| --- | ---: | ---: | ---: |
| First visit to uncached page two | 37.8 ms | 98.3 ms | 60.5 ms |
| First calculus filter in a fresh session, median of three trials | 23.1 ms | 97.2 ms | 74.1 ms |
| First opening of the first note preview | 165.0 ms | 165.8 ms | 0.8 ms, effectively unchanged |

The old page embedded and initially processed all notes; the refined page fetches and typesets newly visible cards. This explains the small first-use costs. Once loaded, cards and their exact preview sources are reused. The full collection remains available for filtering; filtering does not depend on which cards have been loaded.

These are end-to-end interaction measurements, including two animation frames and, for previews, content preparation. Previously reported request-only prototype timings are not substitutes for these actual implementation measurements. The frame timing means sub-millisecond differences should not be interpreted as reliable perceptible changes. Cold optional Mermaid initialization was not benchmarked; its existing loader was left unchanged.

## Publication and watcher verification

The user's actual note files were never edited to produce test publications. A separate temporary copy of the full collection plus nine synthetic fixtures was used: 444 starting notes, 445 after publication.

- A staged `.md.crswap` file caused no rebuild.
- Renaming it to the final published Markdown file caused exactly one content rebuild.
- The new note became first on the homepage, with its actual fallback card present, in **1.31 seconds**.
- The divided search catalogue included the note in **7.98 seconds** from publication.
- No further rebuild was triggered by generated search files.
- Editing an existing fixture invalidated the cached card and preview; deleting a fixture removed it from both catalogues.

These availability timings poll the server output. Hugo's automatic browser reload can occur later, when its entire rebuild completes. The test copy has slightly more notes than the live root site and uses Git information disabled; these publication timings are representative local measurements rather than an exact comparison with the earlier manually observed publication.

Before refinement, the observed two-note publication produced consecutive rebuilds of 105.370 and 104.424 seconds, then a further 119.630-second rebuild after generated-search updates. That older observation was not the identical synthetic experiment, so it should not be treated as a controlled percentage comparison.

## Scope of implementation

- Feed pages retain distinct four-note static fallbacks. An inline metadata catalogue supports all existing filtering and sorting; only the selected page's original card markup is loaded. Cards use shared immutable JSON resources and are cached in the browser.
- Subject lookup/filter metadata is cached while preserving edit/publication invalidation. Newly loaded summaries receive the same MathJax rendering as summaries previously present at initial load.
- MathJax 4.1.1, its New Computer Modern fonts 4.1.3, KaTeX 0.16.11, pseudocode 2.4.0 and citation-js 0.6.9 are served from pinned local assets. The redundant older CDN KaTeX import in pseudocode CSS is removed; the existing page-level KaTeX stylesheet remains. The other CSS rules are unchanged.
- The launcher generates search packs directly in its output directory, avoiding watched source-tree writes. Chromium staging files are ignored. Stopping the launcher also stops its Hugo child.
- No optional renderer, interface control, typography rule, subject definition or note was redesigned or removed. Mermaid retains its existing conditional loader.

## Verification

Passed checks:

- Distinct four-note static pagination, exact preview slices, correct links, full metadata and generated card resources.
- Actual browser paging, cache reuse, late-response protection, subject/variation filters, exact matching, 4/20/default page sizes, both preview modes, saved-size redirects, subject feeds, fetched summary math and mobile layout.
- Full-corpus publication, ignored staging files, single rebuild, search update, preview invalidation and deletion.
- Existing subject-membership, author, math-excerpt, divided-search and search-cache tests.
- Python/JavaScript syntax checks and `git diff --check`.
- Note source SHA-256 hashes matched the saved baseline. The entire full-content search index was byte-identical before and after. Four sampled individual-note article bodies were byte-identical. Desktop screenshots matched visually; mobile overflow check passed.
- A fresh note dependency check found no external HTTP library/font requests and no failed requests; the same 25 math elements rendered. A local blob worker URL is internal, not an external request.

The existing learning-task migration test passes its rendering checks but fails its history comparison on **both** the unchanged baseline and this version. Its assertion assumes an uncommitted migration relative to HEAD. That unrelated test and all note sources were left unchanged.

## Repeating the measurements

Use an available Playwright installation and browser. `PLAYWRIGHT_MODULE` can name its module path; `CHROME_PATH` can name the Chrome executable. `BENCHMARK_OUTPUT` selects an output directory (default: a directory under the system temporary directory).

```sh
node tests/benchmark-localhost.cjs 1313 local
FILTERS_ONLY=1 node tests/benchmark-localhost.cjs 1313 local-filter
node tests/test-feed-loading.cjs
python3 tests/test-pagination-fallback.py
python3 tests/test-hugo-watch.py --full-corpus
python3 tests/test-search-index.py
node tests/test-search-cache.cjs
```

The benchmark's network targets are localhost ports. The browser tests explicitly block public-site requests. Raw before/after measurements, server logs and screenshots for this run are under `/tmp/dyco-refinement`; the benchmark and functional checks are retained in `tests/`.
