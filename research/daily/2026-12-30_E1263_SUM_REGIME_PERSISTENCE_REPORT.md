# E1263 — Sum-regime persistence diagnostic (2026-12-30)

## Status
EXPLORATORY_POSTHOC / NOT PREREGISTERED / NOT PROSPECTIVE. This is a new diagnostic research contribution, not a purchase-policy validation.

## Data
- Source: `data/snapshots/lotto_data_through_1256_20261229.csv`
- Git blob: `f538f63cbe082619af39041d9b6d18fbacb44c34`
- Rows: 1,256; rounds 1..1256.
- Data SHA-256 was not independently recomputed in this execution and is therefore not asserted.
- Target rounds: 251..1256 (1,006 observations); 50-draw trailing window.
- Main numbers only; sum of six main numbers.

## Frozen-for-this-run diagnostic definition
At target t, compute the median of sums from rounds 1..t-1. Compute the mean sum over rounds t-50..t-1. Predict target class 1 (sum above its pre-target historical median) if the trailing-50 mean is above that median; otherwise predict class 0.
Comparator: expanding historical-majority classifier, where historical labels are generated with each historical target's own pre-target median. All predictions use prior-only information.

## Actual results
| Metric | Result |
|---|---:|
| Model correct | 506 / 1,006 |
| Model accuracy | 50.2982% |
| Expanding-majority correct | 510 / 1,006 |
| Comparator accuracy | 50.6958% |
| Paired accuracy difference | -0.3976 percentage points |
| Non-overlapping 50-target blocks | 21 |
| Positive blocks | 7 / 21 (33.33%) |
| Final remainder | 6 targets, retained |

Block-level model-minus-comparator accuracy differences:
- Block 1: 12.0 pp
- Block 2: 6.0 pp
- Block 3: -2.0 pp
- Block 4: -2.0 pp
- Block 5: 12.0 pp
- Block 6: 14.0 pp
- Block 7: -8.0 pp
- Block 8: 0.0 pp
- Block 9: -6.0 pp
- Block 10: 0.0 pp
- Block 11: -4.0 pp
- Block 12: 6.0 pp
- Block 13: 16.0 pp
- Block 14: -14.0 pp
- Block 15: -26.0 pp
- Block 16: 0.0 pp
- Block 17: 12.0 pp
- Block 18: -20.0 pp
- Block 19: -2.0 pp
- Block 20: -2.0 pp
- Block 21: 0.0 pp

## Finding
The trailing-50 sum-mean regime classifier did not outperform the expanding historical-majority comparator. Its accuracy was 0.3976 percentage points lower, and only 7/21 non-overlapping blocks were positive. This provides no support for using recent sum regime as a predictive selector.

## Limitations
- Post-hoc exploratory test; not preregistered before data inspection.
- No untouched holdout or prospective confirmation.
- No Bonferroni-adjusted family inference claimed.
- This is a sum-regime diagnostic, not candidate recall or three-line portfolio validation.
- No candidate numbers or purchase lines generated.
- No changes to Champion, Challenger, allocator, thresholds, or strict gate.

## Decision
Keep sum-regime signal on HOLD / DO NOT USE for purchase selection. The strict three-line purchase policy remains NOT_READY. Existing records remain append-only.
