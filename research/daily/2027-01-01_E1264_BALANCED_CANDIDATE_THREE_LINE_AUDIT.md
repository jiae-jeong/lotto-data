# E1264 — 2027-01-01 cutoff-safe balanced candidate + three-line allocator audit

## Classification
Exploratory historical reproduction / maintenance audit, NOT a preregistered prospective confirmation and NOT a purchase qualification. No candidate list or purchase lines are published in this report.

## Source and provenance
- Target: 1257; cutoff: 1256.
- Source: `data/snapshots/lotto_data_through_1256_20270101.csv`
- Non-empty data rows: 1,256; rounds 1..1256 contiguous.
- Git blob: `c5e5cef8cde509733efa0f4e2783b578f44ad848`
- Recorded SHA-256 in the preserved target artifact: `21bd60539f2f91768b641a4c959c1b03f2dc4663e35216c00735a617dc0a51c9`. This run did not independently recompute the SHA-256.
- A physical blank line exists at CSV line 1247 (plus terminal blank line); it was excluded before parsing. The non-empty records remain contiguous.
- Candidate source blob: `65d5e68740d09eaa7a8d7e0643ed3ad9c665a014`
- Three-line allocator source blob: `ea74fb93f9e5704810a0d51b9a08b49f29fa3513`
- Published runner blob: `06d33391dd7cdc153e099c456f7028e4462ec3ae`

## Actual execution
A standalone deterministic reimplementation of the preserved balanced candidate formula and E045 disjoint allocator was executed over targets 201..1256, each using only rounds through t-1. This is an expanding-window rolling historical evaluation, not nested hyperparameter selection. The original Python/Node files were not invoked as executables in this runtime; source blobs and formulas were read and independently reimplemented. The evaluation therefore does not claim byte-for-byte runner conformance.

Candidate score: mean of population-z-scored frequency in the prior 30 draws and z-scored current gap; ties by ascending number. Allocator: three sequential disjoint tickets; top 16 available candidates per line; E045 structure adjustments; deterministic selection.

## Candidate-stage recall
1,056 targets (rounds 201..1256); mean winning numbers in top-K:

| K | Mean hits | Recall@K | Uniform expectation (mean hits) |
|---:|---:|---:|---:|
| 10 | 1.362689 | 0.227115 | 1.333333 |
| 15 | 2.020833 | 0.336806 | 2.000000 |
| 20 | 2.665720 | 0.444287 | 2.666667 |
| 25 | 3.326705 | 0.554451 | 3.333333 |
| 30 | 3.970644 | 0.661774 | 4.000000 |

These are descriptive point estimates; no candidate-stage multiplicity-adjusted CI or nested model-selection correction was computed here. Small deviations from uniform expectations are not evidence of predictive advantage.

## Three-line portfolio stage
Geometry: three pairwise-disjoint six-number lines, union 18. Exact uniform geometry null:
- expected max-hit = 1.514256248573
- P(any2+) = 0.474976243269
- P(any3+) = 0.071354907146
- expected union coverage = 2.4

Observed rolling results over 1,056 targets:
- max-hit mean = 1.541667; delta = +0.027410
- any2+ = 0.486742; delta = +0.011766
- any3+ = 0.077652; delta = +0.006297
- any4+ = 0.005682 (6/1,056)
- any5+ = 0 (0/1,056)
- any6 = 0 (0/1,056)
- union coverage mean = 2.429924; delta = +0.029924
- max-hit distribution: 0:30, 1:512, 2:432, 3:76, 4:6, 5:0, 6:0.

Moving-block bootstrap: 20,000 replicates, block length 50, retained final remainder block of 6, deterministic seed 2027010101. Two-sided percentile intervals using per-metric alpha 0.0125 (Bonferroni family alpha 0.05 over four primary metrics):

| Primary delta vs exact geometry null | Estimate | Adjusted interval |
|---|---:|---:|
| max-hit | +0.027410 | [-0.030355, +0.073812] |
| any2+ | +0.011766 | [-0.027060, +0.045857] |
| any3+ | +0.006297 | [-0.012643, +0.027130] |
| union coverage | +0.029924 | [-0.060038, +0.102841] |

All four intervals include zero. Non-overlapping 50-target blocks: 22 blocks including the final 6-target remainder; 13/22 had positive any2 delta (59.09%), below the required 65%.

## Gate and interpretation
STRICT FAIL / NOT READY. All four primary adjusted CI lower bounds are not strictly above zero; any2 positive-block share is 59.09%, below 65%. No prospective confirmation exists in this run. No strict gate was relaxed. Historical 1250 five-line results were not used to qualify this three-line policy. No model promotion, freeze, or seal is created.

## Limitations
- This is historical rolling evaluation, not nested walk-forward with independently frozen model selection.
- The current target-1257 artifact records a deterministic research-only three-line result and itself says `strict_portfolio_pass=false`, `NO_THURSDAY_SEAL_FOUND`, and purchase confirmation `NOT_CONFIRMED`.
- The full candidate trace per historical target was generated transiently for the computation but not persisted in this artifact; candidate-stage uncertainty intervals were not computed.
- No user-visible number lines are included. No delivery event or purchase confirmation is asserted.
