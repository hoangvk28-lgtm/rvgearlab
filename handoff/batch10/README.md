# Batch 10 handoff: Stage A data, ready for writers

Stage A ran on 2026-12-12. Do NOT re-run it, no Amazon keys needed. Same workflow as batches 7 to 9.

- `slugs.txt`: 100 lines `cluster|slug` (cluster `LT Auto <silo>` maps to the silo in hybrid-build).
- `pool/<slug>.json`: facts, use `picks`. `imgpool.json`: images for gen-p2-batch.
- `research-camping.md`: camping cluster research. RV clusters need one WebSearch pass each.

Picks are filtered only by the slug's head noun: writers must drop accessories, mismatched specs and duplicate listings. Keep a guide with at least 2 true picks. Max 2 shared ASINs between any two guides, no shared #1 pick.
Low-pick slugs: best-camping-generator-quiet-2000w (2), best-rv-entry-rug (3), best-cotton-sleeping-bag (4), best-hardshell-rooftop-tent (4), best-rv-coffee-maker-12v (4).
Several slugs reuse ASINs already used in older guides (ran with ALLOW_USED); that is fine while the 2-shared-ASIN cap holds among new guides.
