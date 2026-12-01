# E089 — Lagged order-statistic dependence audit
Date: 2026-12-02 KST  
Target: 1253 · cutoff: 1252  
Status: COMPLETE HISTORICAL DIAGNOSTIC · NO PREDICTIVE PROMOTION

## New study question
Do any of the 36 lag-1 cross-correlations between the six sorted order-statistic positions in consecutive six-number draws show evidence of chronological dependence?

This is distinct from the prior E066–E074 selected transition tests and E087/E088 candidate/allocator studies. It is an exchangeability diagnostic only, not a candidate ranker or purchase model.

## Execution
- 1,252 validated draw vectors, rounds 1–1252.
- 36 predeclared Pearson correlations: position i at draw t against position j at draw t+1.
- Primary statistic: maximum absolute correlation over all 36 cells.
- Null: uniformly permute complete draw vectors, without circular wrap.
- 9,999 permutations; xorshift32 with rejection-sampled bounded integers and Fisher–Yates; seed 20261202089.
- Familywise maxT adjustment across all 36 correlations.
- 25 complete non-overlapping 50-draw blocks; final 2-draw remainder retained and marked too short.

## Results
| Measure | Result |
|---|---:|
| Largest absolute observed correlation | 0.053729 |
| Position pair | previous sorted position 3 → next sorted position 5 |
| Permutation 95th percentile of max statistic | 0.086405 |
| Permutation 99th percentile of max statistic | 0.101188 |
| MaxT global p-value | 0.6347 |
| Permutations | 9,999 |
| Familywise alpha | 0.05 |

The observed maximum is below the 95th percentile of the permutation max-statistic distribution. The global maxT test does not detect linear lag-1 dependence. The strongest cell's maxT-adjusted p-value is also 0.6347.

This does **not** prove complete independence: the test is limited to linear lag-1 dependence in sorted order-statistic positions. It does not test all nonlinear, longer-lag, or other forms of dependence.

## Data integrity and provenance
- Snapshot: `data/snapshots/lotto_data_through_1252_20261129.csv`
- 1,252 contiguous rounds; no missing or duplicate rounds; no invalid main or bonus values.
- Two blank physical lines were ignored by the parser.
- SHA-256 recomputed in the available runtime: `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`
- Git blob SHA: `80367b9623e021250c58f197865ecff2b2a128f2`
- Canonical `lotto_data.csv` was not modified.
- The direct official result endpoint was not retrieved; 1252 source metadata records agreement between operator-attributed Yonhap and Newsis reports. <https://www.yna.co.kr/view/AKR20261128051800002> · <https://www.newsis.com/view/NISX20261128_0003887293>

## Maintenance and prior evidence
- H1250-A/B V2 preregistration and workflow audit were read. No V2 dispatch was found; external nested results remain unavailable. These are historical five-line studies and cannot qualify the current three-line policy.
- The 1251 and 1252 original three-line artifacts and corresponding error notes were re-fetched and preserved. No lines were reconstructed.
- Both review notes record line-hit distribution 1/1/0. Purchase confirmation remains unconfirmed; the registry has zero confirmed purchases. The 1252 delivery log entry exists, but actual chat display was not independently verified.
- E088 remains the latest full three-line candidate/allocator evaluation: all four adjusted CI lower bounds failed; any2-positive 50-target block share was 7/18 = 38.89%; no prospective confirmation or strict readiness.

## Operational workflow failure
The latest scheduled DAILY MASTER run (run 46685301030) passed compilation and 9 policy/provenance tests, then failed at the data-freshness guard before full computation. The guard read canonical `lotto_data.csv` at round 1251 and required round 1252. A separately verified 1252 snapshot already exists, but `automation/data_freshness_guard.py` reads only the canonical file. Downstream MASTER steps were skipped.

Do not simply relax the guard: downstream scripts also read `lotto_data.csv`. A safe correction needs a verified runtime snapshot overlay with canonical backup/restore, source hash/row/prefix checks, and regression tests. No production workflow or canonical data file was changed in this run.

## Decision
E089 is a completed historical diagnostic with no detectable linear lag-1 dependence. It does not change any candidate, allocator, strict gate, or purchase status. Target 1253 remains NOT_READY / STRICT FAIL; no freeze/seal, candidate values, TOP30, core/tail, or purchase lines were created. No DELIVERY_LOG or purchase-confirmation mutation was made.
