# 2026-12-16 Daily Research — Draw-order serial dependence audit

## New study
Question: do draw-level aggregate features (sum of six main numbers; odd-count) show lag-1 serial dependence beyond an exchangeable ordering of complete draw rows?

This is a new exploratory diagnostic, not a number-selection model and not a purchase-policy test.

## Preregistration
- Preregistration: `research/daily/2026-12-16_DRAW_ORDER_SERIAL_DEPENDENCE_PREREG.json`
- Preregistration commit: `cac85bd467afc467443fe95b5c082c89b5f486ad`
- Two metrics fixed in advance: lag-1 Pearson autocorrelation of sum; lag-1 Pearson autocorrelation of odd-count.
- Null: jointly permute complete draw rows, preserving each draw's internal number structure and the marginal distribution.
- 100,000 Monte Carlo permutations; xorshift32 seed 20261216; two-sided add-one p-values.
- Bonferroni family alpha .05; per-metric alpha .025.

## Data and integrity
- Retrieved repository source: `data/snapshots/lotto_data_through_1253_20261211.csv`
- Git blob SHA: `0bc9c0a44d4dc7511f3e052e03958267577256dd`
- Parsed nonblank data rows: 1,253; first round 1; last round 1253.
- Round sequence contiguous: true.
- Six main numbers per row, integers 1..45, unique; bonus in 1..45 and excluded from main numbers: true.
- The registered SHA-256 in prior source artifacts is `a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644`; this run did not independently recompute SHA-256 in the execution environment, so it is recorded as the repository-registered digest, not a newly verified digest.
- Important freshness limitation: the canonical CSV ends at 1253. Round 1254 is available in the preserved post-draw artifact and independently corroborated by the 2026-12-12 Yonhap report, but has not been merged into a new canonical 1254-row snapshot in this run. Therefore this is an explicitly cutoff-1253 historical sequence audit, not a current target-1255 model run.

## Results
| Metric | Observed lag-1 autocorrelation | Permutation exceedances | Add-one two-sided p |
|---|---:|---:|---:|
| Sum | +0.00839037 | 76,860 / 100,000 | 0.768602 |
| Odd-count | +0.01539457 | 58,390 / 100,000 | 0.583904 |

Neither result is significant at the preregistered Bonferroni per-metric alpha .025.

## Interpretation
No evidence was found in this test for first-order serial dependence in draw sum or odd-count. This weakens the use of these aggregate features as time-persistence/regime indicators. It does not test higher-order dependence, number-level predictability, or any three-line portfolio metric. A permutation p-value is not a posterior probability that the null is true.

## Maintenance / prior work checked
- Read `LOTTO_PROJECT_PROTOCOL.md`, `AGENTS.md`, and `research/weekly_purchase/1250/REMEDIATION_PLAN_2026-11-06.md`.
- Re-read 1254 post-draw review, candidate/allocator decomposition, original three-line artifact and correction, and DELIVERY_LOG.
- Target 1254 actual displayed lines remain unchanged; post-draw line hits 0/0/2, max-hit 2, any2 true, any3 false, union coverage 2. Purchase remains NOT_CONFIRMED.
- 1254 is retrospective and not prospective confirmation.
- The target-1254 original artifact has strict_portfolio_pass=false and no verified freeze/seal. The historical five-line record through target 1250 was not used to qualify the three-line policy.

## Unresolved strict-gate work
No candidate_recall@K, max-hit/any2/any3/union-coverage geometry-matched historical delta, nested/rolling three-line walk-forward, Bonferroni-adjusted moving-block confidence bounds, 50-target any2-positive block share, or prospective confirmation was newly completed in this study. Strict status remains NOT_READY / no predictive-edge claim. The minimum prospective target count and completion rule remain unspecified in the protocol amendment; no threshold was invented.

## Next test
Build and independently verify a canonical 1..1254 snapshot with provenance for round 1254, then prioritize the registered three-line candidate-vs-allocator failure decomposition using only cutoff-safe target histories. Do not tune against already inspected rounds or present them as untouched/prospective.
