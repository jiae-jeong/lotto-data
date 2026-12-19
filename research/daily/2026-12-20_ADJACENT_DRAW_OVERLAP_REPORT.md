# 2026-12-20 — Adjacent-draw set-overlap exact-null study

## New study
Tested whether the number of main numbers shared by consecutive Lotto 6/45 draws departs from the independent-draw hypergeometric null. This is a retrospective exploratory test, not a confirmatory or prospective test.

## Data and provenance
- Repository base snapshot: `data/snapshots/lotto_data_through_1253_20261205.csv`
- Git blob SHA: `0bc9c0a44d4dc7511f3e052e03958267577256dd`
- Previously registered SHA-256: `a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644`
- Added to working copy only: 1254 (24,33,36,39,41,43; bonus 23) and 1255 (4,14,16,23,31,45; bonus 27), each corroborated by Yonhap and Newsis reports dated 2026-12-12 and 2026-12-19 respectively.
- Validated 1,255 rows, contiguous rounds 1..1255; 1,254 adjacent transitions; no sequence or main-number validity errors. Bonus excluded. Canonical CSV not modified; no new canonical snapshot or SHA-256 for a 1,255-row file is claimed.

## Exact null and observed result
For independent uniform 6-of-45 draws, consecutive-set intersection X follows Hypergeometric(N=45,K=6,n=6). Categories were preregistered as 0, 1, 2, and 3+ shared numbers.

| Shared numbers | Observed | Null probability | Expected |
|---|---:|---:|---:|
| 0 | 484 | 0.400565 | 502.31 |
| 1 | 533 | 0.424127 | 531.86 |
| 2 | 211 | 0.151474 | 189.95 |
| 3+ | 26 | 0.023834 | 29.89 |

- Observed mean overlap: 0.823764; null mean: 0.8.
- Pearson chi-square: 3.508610, df=3, asymptotic p=0.319647.
- The 1254→1255 transition had zero shared main numbers.

## Finding
The observed adjacent-draw overlap distribution does not show a statistically significant departure from the independent uniform null (p=0.3196). The modest difference in mean overlap is not evidence of a useful predictive signal. No model, candidate-ranking, or allocator changes are justified.

## Existing work not repeated
The latest main already contains E088 fixed-bank three-line allocator failure, E089 serial/order-statistic dependence, E090 tail falsification, E091 dynamic selector diagnostics, 12/14 rank calibration, 12/16 serial dependence, and 12/19 high-half descriptive audit. This study asks a distinct question about adjacent draw set intersection.

## Purchase policy
No candidate numbers, TOP30, core/tail, or three purchase lines were generated. Existing 1254 delivery remains unchanged and purchase confirmation remains unconfirmed. Target 1256 is NOT_READY: canonical cutoff-1255 snapshot, dedicated candidate/three-line nested validation, strict geometry-matched CI, 50-target stability, and prospective confirmation are not satisfied by this study.
