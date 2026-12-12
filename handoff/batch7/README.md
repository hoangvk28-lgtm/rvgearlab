# Batch 7 handoff: Stage A data, ready for writers

Stage A ran on 2026-12-12. Do NOT re-run it: this folder already holds the data, so no Amazon keys are needed.

- `slugs.txt`: 97 lines in `cluster|slug` format. The cluster `LT Auto <silo>` maps to that silo in `scripts/hybrid-build.mjs`.
- `pool/<slug>.json`: facts per slug. Use `picks` (asin, brand, price, title, features, sometimes `prior`).
- `imgpool.json`: product images for `gen-p2-batch.mjs`, passed as its first argument.
- `research-camping.md`: research from batch 6 for the camping clusters. The RV clusters (towing, rv-care, interior, camping-travel, power, water) still need research, one pass per cluster.

Picks are filtered only by the slug's head noun. Writers must drop accessories, mismatched specs and duplicate listings. A guide is kept with at least 2 true picks.
Low-pick slugs: best-teardrop-trailer-tent (3), best-rv-accessories-for-winter (3), best-rv-accessories-for-boondocking (3), best-rv-tv-for-12-volt (4).
Dropped (no products): best-rv-storage-ideas-for-kitchen, best-rv-toilet-chemicals-for-hot-weather, best-rv-membership-for-boondocking.
