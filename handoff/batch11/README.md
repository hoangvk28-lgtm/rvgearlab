# Batch 11 handoff: Stage A data, ready for writers

Stage A ran on 2026-12-12. Do NOT re-run it, no Amazon keys needed. Same workflow as batches 7 to 10. This is the last batch from the 500-topic list.

- `slugs.txt`: 98 lines `cluster|slug` (cluster `LT Auto <silo>` maps to the silo in hybrid-build).
- `pool/<slug>.json`: facts, use `picks`. `imgpool.json`: images for gen-p2-batch.
- `research-camping.md`: camping cluster research. RV clusters need one WebSearch pass each.

Picks are filtered only by the slug's head noun: writers must drop accessories, mismatched specs and duplicate listings. Keep a guide with at least 2 true picks. Max 2 shared ASINs between any two guides, no shared #1 pick.
Low-pick slugs: best-camping-bench (2), best-camping-shelves (2), best-microspikes (2), best-squeeze-water-filter (2), best-campervan-fridge (4), best-hiking-staff (4), best-muck-boots (4), best-rv-table-replacement (4).
Dropped (no products): best-induction-camp-stove, best-carabiners.
Some slugs reuse ASINs from older guides (ALLOW_USED); fine while the 2-shared-ASIN cap holds among new guides.
