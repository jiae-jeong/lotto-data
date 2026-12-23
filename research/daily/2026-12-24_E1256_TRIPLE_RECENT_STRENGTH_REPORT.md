# 2026-12-24 — E1256 triple recent-strength falsification

## NEW STUDY
Question: Do triples with unusually high occurrence strength in the immediately preceding 50 draws recur in the next draw more often than the exact uniform triple-bank expectation?

This tests the unresolved triple-recent-strength falsification item in AGENTS.md. It is distinct from the already-completed pair/triple association tests, adjacent-draw overlap test, lagged aggregate-feature tests, and single-number due/gap tests.

## Preregistration and provenance
- Preregistration: `research/daily/2026-12-24_E1256_TRIPLE_RECENT_STRENGTH_PREREG.json`
- Preregistration commit: `ec452f521b924c6d2933168dad5da233e3834073`
- Source: `data/snapshots/lotto_data_through_1253_20261211.csv`
- Source Git blob SHA: `0bc9c0a44d4dc7511f3e052e03958267577256dd`
- Repository-registered source SHA-256: `a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644`; not independently recomputed in this run.
- Validated rows: 1,253, rounds 1..1253. Round sequence contiguous; each draw has six distinct integers 1..45; bonus is valid and excluded from main-number triples.
- Target evaluations: 401..1253 inclusive, 853 targets. For every target t, only draws 1..t-1 determine the ranking.

## Frozen method
- Triple universe: C(45,3) = 14,190 unordered triples.
- Recent window: immediately preceding 50 draws.
- Prior comparison window: preceding 150 draws before the recent window.
- Score: (recent_count+0.5)/51 - (prior_count+0.5)/151.
- Select exactly top 1,000 triples. Ties: recent count descending, prior count ascending, then lexicographic triple index.
- Evaluate the number of selected triples present in the next draw. Every six-number draw contains exactly C(6,3)=20 triples.
- Exact expected hits for any fixed bank of 1,000 distinct triples: 1,000*20/14,190 = 1.4094432699. This is exact by linearity of expectation; no independence among selected triples is assumed.

## Actual results
- Mean selected-triple hits: 1.3774912075 per target.
- Exact-null expectation: 1.4094432699.
- Difference: -0.0319520624 selected triples per target.
- Non-overlapping 50-target blocks: 17 complete blocks plus final 3-target remainder.
- Positive blocks: 5/18 = 27.78%; final remainder retained and was negative.
- Descriptive block bootstrap: 20,000 resamples of the 17 complete block means, seed 20261224; 95% interval for the complete-block mean delta: [-0.1176785640, +0.0787920242]. The final 3-target remainder is retained in the full-sample point estimate and block-share calculation, but excluded from this interval because it is not a complete 50-target block.
- This interval is exploratory and is not the project’s required four-metric portfolio strict-gate interval.

## NEW FINDING
The fixed recent-strength top-1,000 triple bank did not outperform the exact uniform expectation on the historical target range. Its point estimate was lower, only 5 of 18 retained blocks were positive, and the block interval includes zero.

This weakens the specific hypothesis that a recent-50 triple-rate excess, compared with the preceding 150 draws, provides a useful next-draw triple signal. It does not prove that all triple features are useless. No alternate K/window search was run.

## Decision
- Status: `WEAK / DO NOT PROMOTE`.
- No candidate ranking, model weights, three-line allocator, or purchase policy changed.
- The historical targets 401..1253 have already been observed and previously explored; this is not untouched, prospective, or confirmatory evidence.
- This study does not satisfy candidate_recall@K, max-hit, any2/3/4/5/6, union-coverage portfolio CI, geometry-matched three-line null, nested outer validation, or prospective confirmation. No three-line PASS is implied.

## Maintenance / latest draw
- Current public latest draw remains 1255, drawn 2026-12-19: 4, 14, 16, 23, 31, 45; bonus 27. Yonhap reported the operator-provided result on 2026-12-19; Newsis independently reported the same numbers.
- The repository's immutable data snapshot still ends at 1253. Therefore it is not a cutoff-1255 source for target 1256.
- The repository tree inspected in this run contains target-1254 artifacts but no target-1255 pre-draw recommendation/post-draw review path. No 1255 recommendation or delivered numbers were reconstructed.
- Preserved target-1254 artifact and post-draw review were read. Its original three lines remain unchanged; hits [0,0,2], max-hit 2, any2 true, any3 false, union coverage 2/6; purchase confirmation NOT_CONFIRMED.
- Target-1253 and 1252 error-note reviews were also checked; historical records and the delivery log remain unchanged.
- No new numbers were displayed, so no DELIVERY_LOG delivery event was appended.

## Target-1256 readiness
`NOT_READY`. Required source cutoff 1255 is absent from the canonical snapshot; no independent current SHA-256 recomputation, full candidate/allocator nested validation, Bonferroni-adjusted four-metric CI, 50-target policy block stability, or approved prospective completion rule is established. The existing strict gate remains unchanged. No candidates, TOP30, core/tail, or purchase lines are released.

## Next test
Use a newly frozen, pre-draw target-safe artifact for the next eligible round that records the complete candidate ranking and exact three-line incidence before outcome publication. Keep this historical triple falsification as WEAK and do not retune it on the same targets.
