# Daily Lotto Research — 2026-12-12

## NEW STUDY: trailing-50 sum regime persistence (R1254)

Question: does a regime estimate based only on the preceding 50 draw sums improve one-step-ahead prediction of the next six-main-number sum, compared with the fixed theoretical mean of 138?

This study was selected from the unresolved regime-detection priority in `AGENTS.md`. It is a raw-outcome regime diagnostic, not a number selector or three-line portfolio model.

### Preregistration and provenance
- Preregistration was committed before evaluation: `research/daily/2026-12-12_R1254_REGIME_SUM_PERSISTENCE_PREREG.json`.
- Preregistration commit: `bb71de447753bf82240c030a5cab7f507808e161`.
- Immutable data: `data/snapshots/lotto_data_through_1253_20261205.csv`.
- Git blob: `0bc9c0a44d4dc7511f3e052e03958267577256dd`.
- SHA-256 recorded in source registry: `a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644`.
- 1,253 records, rounds exactly 1..1253; six main numbers used; bonus excluded.
- Target window: 201..1253 (1,053 targets). Every prediction used only rounds <= t-1.
- Fixed baseline: theoretical expected sum 138.
- Regime forecast: trailing 50-target pre-draw sum mean.
- Secondary descriptive comparator: expanding historical mean.
- Primary loss: squared error. Positive improvement means trailing-50 forecast has lower squared error.
- Inference: circular moving-block bootstrap, 20,000 replicates, block length 50, seed 12541212; two-sided percentile 95% interval.

### Actual results

| Comparison (baseline loss minus trailing-50 loss) | MSE improvement | MAE improvement |
|---|---:|---:|
| Fixed theoretical mean 138 | -18.50037 | -0.28393 |
| Expanding historical mean (secondary) | -16.45926 | -0.25474 |

Primary 95% moving-block interval for MSE improvement: **[-29.22770, -6.22136]**. Only 0.21% of bootstrap replicates were positive.

Secondary expanding-mean comparison 95% interval: [-27.16500, -4.60593]; 0.475% of bootstrap replicates were positive.

### Finding and decision
The trailing-50 sum regime estimate performed worse than the fixed theoretical mean on the preregistered primary loss over the historical target window. The interval was entirely below zero. This is evidence against using this trailing-50 mean as a sum-regime forecast under this exact specification and window.

- Status: `REJECT_FOR_THIS_TARGET_AND_METRIC`.
- No window search, post-hoc regime threshold, or alternate target range was tried.
- No model weights, candidate ranking, or three-line allocator changed.
- This does not establish that every possible regime detector is useless; it rejects only this preregistered trailing-50 sum-mean rule.
- This is historical evaluation, not prospective confirmation and not evidence about winning-number probabilities.

### Reproducibility
- Script: `research/daily/2026-12-12_R1254_REGIME_SUM_PERSISTENCE.js`.
- Results: `research/daily/2026-12-12_R1254_REGIME_SUM_PERSISTENCE_RESULTS.json`.
- Source SHA/blob preserved above.
- Round continuity, six-number uniqueness/range, bonus exclusion, and prior-only target inputs checked.

## MAINTENANCE / ROUND STATUS

- 2026-12-12 is the scheduled 1254 draw date; a fresh search result reports the draw is scheduled for 20:35 KST and that 1253 remains the latest completed round at this morning's check: https://lotto.oot.kr/?round=1254 .
- Current pre-draw target remains 1254, cutoff 1253.
- No 1254 outcome was included or inferred.
- 1253 original recommendation artifacts and the existing DELIVERY_LOG were not modified. No new numbers were displayed; no delivery event was appended. Purchase confirmation remains separate and unconfirmed.
- The 2026-11-21 strict-gated visibility amendment remains authoritative: no candidate numbers, TOP30, core/tail, or purchase lines before verified strict PASS. No verified 1254 three-line freeze/seal has been established in the latest 2026-12-11 audit; therefore no purchase lines are available to reproduce.
- This regime-sum diagnostic does not evaluate candidate_recall@K, max-hit, any2/3/4/5/6, union coverage, target-specific geometry-matched portfolio nulls, matched-random three-line portfolios, or the strict purchase gate. Those remain separate and unevaluated here.

## NEXT TEST
Move to the next unresolved regime-detection question using frozen model per-target prequential score sequences, if the full target-level score data and exact historical model implementations can be verified. Otherwise keep legacy A/C/contrarian sources marked NOT FOUND/NOT EXECUTED and select the next independent registered queue item. Do not infer model regimes from aggregate scorecards alone.
