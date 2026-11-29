# E087 — Candidate margin regime diagnostic (2026-11-30)

## Research question
Does the frozen consensus score's rank-30/rank-31 margin identify target rounds with different candidate recall, using a threshold learned only before the outer evaluation period?

## Preregistration and execution
- Preregistered before evaluation: `research/weekly_purchase/1253/E087_CANDIDATE_MARGIN_REGIME_PREREG_20261130.json`.
- Runner blob SHA: `0e895afd250ad25fcdf218900de5ec75fdfedc9b`; feature-source blob SHA: `65d5e68740d09eaa7a8d7e0643ed3ad9c665a014`.
- Source: 1,252 rounds through cutoff 1252; SHA-256 `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`; Git blob `80367b9623e021250c58f197865ecff2b2a128f2`.
- Training targets 401–600 (200); outer historical targets 601–1252 (652).
- Every target ranking used only rounds through target−1. Threshold was frozen at the training-period median margin.
- Bootstrap: 4,000 replicates; 50-target non-overlapping blocks; 13 full blocks resampled with replacement; final 2-target remainder retained; Bonferroni family alpha .05 / five K values = .01 per two-sided interval.
- This is a historical exploratory diagnostic, not a clean holdout, nested external validation, or prospective confirmation. Rounds 1244–1252 are explicitly contaminated live-history diagnostics.

## Primary result
Training-only median margin: **0.00879125**. Outer high-margin targets: **347/652 (53.2%)**; low-margin targets: **305/652**.

| K | High-margin recall | Low-margin recall | High−low | Bonferroni 99% CI | Exact uniform |
|---:|---:|---:|---:|---:|---:|
| 10 | 22.81% | 21.20% | 1.61 pp | [-1.45, 4.11] pp | 22.22% |
| 15 | 34.39% | 32.90% | 1.49 pp | [-2.08, 4.55] pp | 33.33% |
| 20 | 45.20% | 43.93% | 1.26 pp | [-1.99, 4.25] pp | 44.44% |
| 25 | 56.44% | 55.57% | 0.86 pp | [-2.37, 3.44] pp | 55.56% |
| 30 | 67.29% | 66.89% | 0.41 pp | [-2.21, 2.96] pp | 66.67% |

The primary candidate_recall@30 contrast is **0.406 percentage points**, with a Bonferroni-adjusted 99% interval of **[-2.215, 2.959] pp**. It includes zero. The frozen margin therefore did **not** demonstrate a reliable high-/low-recall regime separation.

## Block stability
For candidate_recall@30, high-margin minus low-margin was positive in **8/13** full 50-target blocks (61.5%). The final two-target remainder contained only low-margin targets, so its high-minus-low contrast is undefined and is retained separately rather than discarded or counted as positive.

## Maintenance: full-data descriptive checks
- Long-run appearances: 7512 total across 45 numbers; mean 166.93 per number; min/max 138/188.
- Current gap: mean 6.84, median 4, maximum 26.
- Recent 10/30/50/100 frequency ranges (minimum–maximum): 10회 0–5; 30회 1–10; 50회 3–12; 100회 9–21.
- Pair/triple counts: 990/990 possible pairs observed (0 never observed); 11826/14,190 triples observed (2364 never observed).

## Decision
- E087 is a candidate-stage diagnostic only. It did not evaluate max-hit, any2/3/4/5/6, union coverage, allocator geometry, or portfolio nulls.
- No candidate model or allocator is promoted. No strict purchase gate is passed.
- Target 1253 remains NOT_READY: the current E045 evidence is not cutoff-matched to 1252, and the prospective minimum-target/completion rule remains unspecified.
- No candidate values, TOP30, core/tail, or purchase lines were generated or displayed. No DELIVERY_LOG event was appended; purchase confirmation remains separate.

## Next test
Independently reproduce E087 from the pinned runner and source, then continue a separately preregistered three-line portfolio validation without reusing the same outer results for tuning. Resolve prospective completion policy only through a separately approved, versioned rule.
