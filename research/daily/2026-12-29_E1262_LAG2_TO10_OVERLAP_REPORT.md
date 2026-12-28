# E1262 — Lag 2..10 main-number overlap persistence audit
- Date: 2026-12-29
- Classification: preregistered historical exploratory serial-dependence test; not prospective confirmation.
- Preregistration: `research/daily/2026-12-29_E1262_LAG2_TO10_OVERLAP_PREREG.json`
- Code: `automation/e1262_lag_overlap_study_v1.js` (Git blob `ef2d8eb5763b20eeb8eeb76f2e6340df8964271d`)

## New research question
E1261 tested only lag-1 consecutive-draw overlap. E1262 asks whether main-number set overlap at fixed lags 2 through 10 differs from the independent 6/45 exact null, using one common target range and family-wise correction.

## Data audit
- Historical snapshot: 1..1255, 1,255 valid rows; two blank physical lines were excluded.
- Contiguous rounds, six distinct main numbers in 1..45, valid distinct bonus: passed; zero row errors.
- Git blob: `cf732cd974d94ba17e46148fdc0082d4eeacc21e`.
- Registered SHA-256: `b5049245a607bc9513f46d15ac38674a9d53f49b22d73e7a866fac201014b1ea`; not independently recomputed in this execution.
- Round 1256 was appended in memory from Donghaeng's official result (2026-12-26): 9, 10, 15, 21, 23, 40; bonus 28. No combined 1..1256 CSV or digest was created.
- Common targets: 11..1256 (1,246 targets) for each lag.

## Method
For each lag k=2..10, count the intersection between target draw t and draw t-k. Under independent draws, the exact null is Hypergeom(N=45,K=6,n=6), with expected overlap 0.8. The 1,246 targets were partitioned into 24 complete 50-target blocks plus a final 46-target remainder. A 20,000-replicate percentile block bootstrap resampled the 24 complete blocks and included the final remainder exactly once per replicate. Nine two-sided comparisons use Bonferroni family alpha 0.05 (CI level 99.4444%).

## Results
| Lag | Mean overlap | Delta vs 0.8 | Positive blocks | Share | Adjusted CI |
|---:|---:|---:|---:|---:|---:|
| 2 | 0.83708 | +0.03708 | 14/25 | 56% | [-0.03034, +0.11252] |
| 3 | 0.78491 | -0.01509 | 9/25 | 36% | [-0.07448, +0.04912] |
| 4 | 0.77127 | -0.02873 | 8/25 | 32% | [-0.07448, +0.02343] |
| 5 | 0.80658 | +0.00658 | 13/25 | 52% | [-0.05076, +0.06517] |
| 6 | 0.77608 | -0.02392 | 11/25 | 44% | [-0.07163, +0.02263] |
| 7 | 0.83708 | +0.03708 | 17/25 | 68% | [-0.02793, +0.10128] |
| 8 | 0.81380 | +0.01380 | 13/25 | 52% | [-0.05040, +0.08042] |
| 9 | 0.82986 | +0.02986 | 15/25 | 60% | [-0.02713, +0.08925] |
| 10 | 0.75843 | -0.04157 | 8/25 | 32% | [-0.10096, +0.01541] |

Every family-wise adjusted interval includes zero. Lag 7 has the largest positive block share (68%), but its adjusted interval still includes zero; it is not promoted or singled out for post-hoc tuning.

## Finding and disposition
No lag from 2 through 10 provides evidence of a stable departure from the independent-draw overlap expectation after the registered multiplicity correction. The study is descriptive/historical and does not imply a next-draw prediction edge.

No candidate ranking, three-line allocator, geometry-matched portfolio null, or strict purchase gate was evaluated. No model weights or purchase policy were changed. No candidate numbers or purchase lines were generated or displayed. No DELIVERY_LOG entry is required.

## Maintenance / next test
E1261's lag-1 result remains unchanged. The next unresolved research task is to connect the existing candidate-stage failure decomposition to complete per-target traces, without reconstructing missing historical rankings or changing the frozen E054/E045 artifacts. Prospective confirmation minimum and completion rule remain unspecified in the policy and are not invented here.
