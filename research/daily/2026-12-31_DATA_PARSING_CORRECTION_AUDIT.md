# 2026-12-31 DATA PARSING CORRECTION AUDIT

Status: MAINTENANCE/RECHECK; append-only; no model promotion and no number output.

## Source
- Repository: jiae-jeong/lotto-data
- Path: data/snapshots/lotto_data_through_1256_20261229.csv
- Git blob SHA: f538f63cbe082619af39041d9b6d18fbacb44c34
- Parsed header: round,date,no1,no2,no3,no4,no5,no6,bonus
- Rows parsed: 1,256 data rows; round sequence 1..1256.
- Correct main-number columns: CSV fields 3 through 8 (zero-based indices 2..7); bonus is field 9 (index 8).
- Independent SHA-256: NOT COMPUTED in this run. No SHA-256 claim is made.

## Validation executed
- All round IDs equal their expected sequential index 1..1256.
- Each row has six distinct integer main numbers in 1..45.
- Bonus is an integer in 1..45 and is not among that row's six main numbers.
- Validation errors: 0.
- Latest row main numbers: 9,10,15,21,23,40; bonus 28.

## Corrected full-history frequency counts
Expected mean count per number = 1,256*6/45 = 167.4666667.
Top ten:
- 34: 188
- 13: 184
- 27: 184
- 18: 183
- 12: 181
- 45: 178
- 33: 177
- 40: 176
- 14: 175
- 16: 175

Bottom ten:
- 9: 139
- 32: 148
- 22: 148
- 41: 153
- 23: 154
- 25: 155
- 5: 155
- 29: 157
- 30: 158
- 2: 158

## Recent-window frequency counts
- Last 10 draws: top 16=4, 23=4, 14=3, 18=3, 45=3.
- Last 30 draws: top 16=8, 18=8, 13=7, 23=7.
- Last 50 draws: top 18=11, 38=11, 13=10, 27=10, 28=10.
- Last 100 draws: top 16=20, 27=20, 28=19, 23=18, 38=18.

## Current main-number absence since last appearance
- 17: 30 draws
- 30: 28
- 3: 26
- 37: 19
- 7: 15
- 13: 12
- 26: 12
- 8: 9
- 22: 9
- 38: 8

## Correction note
A prior conversational summary reported frequency counts that did not match a correct parse of the CSV header. That summary must not be used as a source of truth. This append-only audit records the corrected calculations from the actual source columns. It does not alter the CSV, historical recommendation artifacts, prior research files, or delivery ledger.

## Interpretation and limits
These are descriptive historical counts only. They do not establish predictive advantage. This run did not execute candidate_recall@K, the three-line allocator walk-forward, geometry-matched portfolio nulls, adjusted confidence intervals, or prospective confirmation. The strict three-line policy therefore remains NOT_READY; no candidate or purchase lines are released.
