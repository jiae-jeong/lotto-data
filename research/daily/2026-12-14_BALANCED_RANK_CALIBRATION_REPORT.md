# 2026-12-14 Daily Research — Balanced rank calibration

## New study
Question: does the frozen prior-30 frequency/gap balanced score produce monotone out-of-sample hit calibration by rank, rather than merely a top-K recall point estimate?

## Data and cutoff
- Source: `data/snapshots/lotto_data_through_1253_20261211.csv`, Git blob `0bc9c0a44d4dc7511f3e052e03958267577256dd`.
- 1,253 source rows verified contiguous; target 1254 appended only from the preserved post-draw record (24,33,36,39,41,43; bonus 23).
- Rolling targets: 31–1254 (1,224 targets); each target uses exactly the prior 30 draws, so target t uses information through t-1.
- Historical snapshot SHA-256 registered in source artifact: `a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644`. Appended 1254 is not represented as part of that snapshot hash.

## Formula
For each target and number n: score = 0.5*z(population-standardized count in prior 30 draws) + 0.5*z(population-standardized gap since last appearance); absent in window gap=30; ties ascending number. Rank all 45 numbers.

## Results
| Rank band | Hits | Slots | Hit rate | Uniform expectation |
|---|---:|---:|---:|---:|
| 1-5 | 840 | 6120 | 13.7255% | 13.3333% |
| 6-10 | 800 | 6120 | 13.0719% | 13.3333% |
| 11-15 | 841 | 6120 | 13.7418% | 13.3333% |
| 16-20 | 773 | 6120 | 12.6307% | 13.3333% |
| 21-25 | 796 | 6120 | 13.0065% | 13.3333% |
| 26-30 | 814 | 6120 | 13.3007% | 13.3333% |
| 31-35 | 800 | 6120 | 13.0719% | 13.3333% |
| 36-40 | 849 | 6120 | 13.8725% | 13.3333% |
| 41-45 | 831 | 6120 | 13.5784% | 13.3333% |

- Top-10 hit rate: 13.3987% (1640/12240); uniform expectation 13.3333%.
- Bottom-10 hit rate: 13.7255% (1680/12240).
- Top10 minus bottom10: -0.3268 percentage points.
- Non-overlapping 50-target blocks: 25 blocks including final residual block of 24; positive top-10-vs-uniform blocks 12/25 (48.00%).

## Interpretation
The score ranking is not monotone: middle and lower rank bands are comparable to or above the top band; top-10 is only descriptively near the uniform 6/45 per-slot rate. This weakens the idea that the current balanced score is a calibrated ranking signal. No model change or promotion. This is exploratory calibration on the already-used historical stream, not untouched confirmation; no multiplicity-adjusted CI was registered for this analysis, so no strict-gate claim is made.

## Maintenance
- 1254 actual 3-line review preserved: max-hit 2, union coverage 2, any2 yes, any3+ no; purchase unconfirmed.
- 1254 post-draw candidate decomposition remains single-target descriptive only. The 1254 three-line artifact explicitly had no Thursday seal and strict_pass=false.
- Historical 5-line studies were not used to qualify the 3-line policy.

## Status
Target 1255: NOT_READY. Candidate ranking calibration is exploratory; the strict three-line gates (geometry-matched exact null, nested/rolling evaluation, Bonferroni-adjusted lower bounds for max-hit/any2/any3/union coverage, 50-target positive-block share >=0.65, leakage, prospective confirmation) are not established by this study.
