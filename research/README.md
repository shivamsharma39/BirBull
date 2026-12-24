# BirBull historical research

## Coverage (honest)
- Prices: 5 years daily (1,235 trading days, Dec 2021–Dec 2026) for NIFTY, BANKNIFTY, SENSEX + 10 sample stocks — `prices_daily.csv`.
- Sharp-move days: 241 days with |Nifty return| ≥1%.
- Headlines: GDELT archive prior-day headlines obtained for only 45 usable sharp days; GDELT rate-limited (HTTP 429) most requests, so this is a **sample, not years of trained headlines**. Re-run `build_dataset.py` later (failures no longer cached) to fill coverage gradually. GDELT coverage/quality varies by year/source; survivorship and query bias apply.
- Example requested date 23 Sep 2026 was among rate-limited days — no headlines retrieved for it yet.

## Event-study findings (prior-day headline sentiment → sharp-day return, no lookahead)
- All usable: n=41, direction hit 56.1%, correlation 0.106 — weak signal.
- Walk-forward: train <2025 n=26 hit 50.0% corr 0.069; test ≥2025 n=15 hit 66.7% corr 0.181. Year-by-year unstable (2024 n=3, 0%).
- Conclusion: do **not** overfit lexicon weights to this sample. It supports v2's conservative design: wide neutral band, corroboration, catalyst>descriptive headlines.
- Calibration: median |Nifty daily return| 0.485%, p90 1.38% — supports v2 predicted-move cap ~0.55–0.65% for typical calls vs v1's ~2%.

## Files
`build_dataset.py` pipeline, `prices_daily.csv`, `event_study.csv`, `coverage.json`, `gdelt_cache.json`.
