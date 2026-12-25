# 2026-12-26 — E1260 balanced TOP30 prior-block regime persistence

## Research question (preregistered before this test)
Does the immediately preceding non-overlapping 50-target block's candidate_recall@30 delta versus the exact uniform expectation predict the next 50-target block's delta for the frozen balanced frequency-plus-gap ranker?

Preregistration: `research/daily/2026-12-26_E1260_BALANCED_TOP30_PRIOR_BLOCK_REGIME_PREREG.json` (commit `45aa4b8da270c52e13e6a891bae0a73fd314c603`).

## Executed
- Data: rounds 1–1255, 1,255 rows, contiguous, zero row validation errors.
- Git blob SHA: `cf732cd974d94ba17e46148fdc0082d4eeacc21e`.
- Independently recomputed SHA-256: `b5049245a607bc9513f46d15ac38674a9d53f49b22d73e7a866fac201014b1ea` (matches source provenance).
- Model: `CANDIDATE_RECALL_BALANCED_SIGNAL_V1`, source blob `65d5e68740d09eaa7a8d7e0643ed3ad9c665a014`.
- Cutoff-safe targets: 201–1255 (1,055 targets); each target ranked from rounds 1..t-1 only.
- 50-target non-overlapping blocks: 21 full blocks plus final 5-target remainder, retained.
- Regime test: 20 adjacent complete-block pairs; Spearman statistic; 100,000 two-sided permutations, seed `2026122601`.

## Candidate recall vs exact uniform expectation
| K | Mean hits | Uniform mean | Delta | Observed 3+ capture | Uniform 3+ | Positive block share | Bonferroni 99% CI for delta |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 10 | 1.363033 | 1.333333 | +0.029700 | 0.124171 | 0.112876 | 0.5000 | [-0.044234, +0.107425] |
| 15 | 2.021801 | 2.000000 | +0.021801 | 0.318483 | 0.311375 | 0.5000 | [-0.050237, +0.097630] |
| 20 | 2.666351 | 2.666667 | -0.000316 | 0.556398 | 0.552710 | 0.5455 | [-0.078041, +0.073618] |
| 25 | 3.327014 | 3.333333 | -0.006319 | 0.762085 | 0.769202 | 0.6364 | [-0.073618, +0.048657] |
| 30 | 3.971564 | 4.000000 | -0.028436 | 0.911848 | 0.915425 | 0.5000 | [-0.104265, +0.046445] |

Intervals use 20,000 block bootstrap replicates, seed `2026122608`, resampling the 21 complete 50-target blocks and retaining the final 5-target residual block. Five K values receive Bonferroni 99% intervals. Every interval includes zero.

## NEW STUDY: prior-block regime persistence
- 20 sequential complete-block pairs.
- Spearman rho = **+0.254064**.
- Two-sided permutation p = **0.274917** (27,491/100,000 extreme; plus-one correction).
- Prior-positive block rule accuracy = **0.60**; majority-class baseline = **0.55**; always-positive baseline = **0.45**.
- The 5-target residual block is descriptive only: previous complete block delta +0.02; residual delta +0.60.

### Finding
The weak positive rank correlation is not statistically persuasive. The simple prior-block sign rule is only slightly above the majority-class baseline on 20 transitions. There is no reliable evidence that recent candidate-stage performance regimes persist into the next 50-target block.

This is historical/exposed validation, not prospective confirmation. Do not promote the balanced ranker or infer three-line purchase edge from this candidate-stage result.

## Maintenance / target-1256 artifact audit
The pre-existing target-1256 artifact was independently checked against the 1,255-row cutoff snapshot:
- Source SHA-256 matches the registered value.
- Three six-number lines, valid range, disjoint union18.
- Recomputed candidate ranks match the artifact.
- Deterministic E045 allocator replay reproduces the stored artifact exactly.
- Artifact explicitly records `strict_portfolio_pass=false`, `RESEARCH_ONLY`, and `NO_THURSDAY_SEAL_FOUND`.
- Purchase confirmation remains `NOT_CONFIRMED`.

The artifact's exact line values are intentionally omitted here. This study did not display candidate numbers or purchase lines and did not append a delivery event.

## Project disposition
- Candidate regime hypothesis: **WEAK / NOT SUPPORTED**; retain as a falsified/weak historical result, not a promotion.
- Strict three-line policy: **NOT_READY**. The four required geometry-matched portfolio CI lower bounds, 50-target any2 stability gate, nested/rolling portfolio validation, and prospective confirmation are not established by this study.
- No threshold was relaxed. No random or fallback numbers were generated.
- No original recommendation, failure registry, or delivery ledger was overwritten.

## Reproducibility metadata
- Data Git blob: `cf732cd974d94ba17e46148fdc0082d4eeacc21e`
- Data SHA-256: `b5049245a607bc9513f46d15ac38674a9d53f49b22d73e7a866fac201014b1ea`
- Ranker code blob: `65d5e68740d09eaa7a8d7e0643ed3ad9c665a014`
- Target-1256 artifact blob: `0ea1b30f0d575f856f2f92d968fe7e74db0f6f26`
- Result record: `research/daily/2026-12-26_E1260_BALANCED_TOP30_PRIOR_BLOCK_REGIME_RESULTS.json`
