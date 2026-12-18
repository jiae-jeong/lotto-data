# Daily research maintenance and exploratory draw-structure audit — 2026-12-19

## Evidence class
POST_DRAW_EXPLORATORY + DATA_REFRESH_MAINTENANCE. This is not a preregistered confirmatory test, not an untouched holdout, not prospective confirmation, and not eligible for candidate/allocator promotion.

## Source and provenance
- Base source: `data/snapshots/lotto_data_through_1253_20261211.csv`
- Retrieved Git blob SHA: `0bc9c0a44d4dc7511f3e052e03958267577256dd`
- Previously registered source SHA-256: `a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644` (referenced from the preserved 1254 delivery artifact; not independently recomputed in this run).
- In-memory append only: round 1254, 2026-12-12, main 24,33,36,39,41,43; bonus 23.
- Corroboration: Yonhap 2026-12-12 and Newsis 2026-12-12.
- Canonical CSV and immutable 1253 snapshot were not modified. No new 1254 canonical snapshot was created.

## Data validation on the working copy
- Rows: 1,254.
- Round sequence: contiguous 1..1254.
- Main numbers per row: 6.
- Main-number uniqueness and 1..45 range: all rows passed.
- Bonus: valid 1..45 and distinct from main numbers for all rows.
- Validation errors: 0.
- The 1254 row was appended only in memory for this calculation; it is not represented as a verified canonical repository file.

## New exploratory calculation: 1254 high-half concentration in historical context
The high half was defined mechanically as 23..45 (23 values) and low half as 1..22 (22 values). This definition is descriptive only and was not used to select any candidate.

For a uniform 6-of-45 draw:
- P(at least 5 of 6 in 23..45) = 0.10328039326904896.
- P(all 6 in 23..45) = 0.012393647192285877.

Observed across the 1,254-row working copy:
- Draws with at least 5 numbers in 23..45: 131.
- Draws with all 6 numbers in 23..45: 18.
- Uniform expected counts: 129.5136 and 15.5416 respectively.
- Target 1254 had all six main numbers in 23..45.

This is a post-hoc descriptive tail check prompted by the already observed 1254 result. It is not a valid prospective test and no inferential p-value or model update is claimed. The observed historical counts are close to the uniform expectations; the single 1254 outcome does not justify changing high/low weights.

## Maintenance metrics computed on the 1..1254 working copy
- Number-frequency totals: 7,524 main-number observations (=1,254 x 6).
- Distinct observed pairs: 990.
- Distinct observed triples: 11,835.
- Current longest absence in the working copy: 28 rounds (one number); this is descriptive only and not a due-number signal.
- Recent-window frequency dispersion (population SD across 45 numbers):
  - last 10 draws: 1.0541
  - last 30 draws: 1.7385
  - last 50 draws: 2.1292
  - last 100 draws: 2.8674
These are maintenance/descriptive statistics, not evidence of predictive advantage. Individual candidate rankings are intentionally omitted from this report.

## Prior-art and anti-repetition review
Read before this run:
- `LOTTO_PROJECT_PROTOCOL.md`
- `AGENTS.md`
- `research/weekly_purchase/1250/REMEDIATION_PLAN_2026-11-06.md`
- Champion/challenger preregistration: `research/weekly_purchase/1250/H1250_AB_PREREGISTRATION_2026-11-10_V2.json`
- Latest relevant state: `lotto_project_state_2026-12-06.md`
- Latest queue and addendum: `automation/research_queue_v2.json`, `automation/research_queue_v2_addendum_20261201_E088.json`
- Failure/review records: E088, E089, E090, E091 context, 1253 and 1254 post-draw error notes, DELIVERY_LOG, purchase-confirmation registry.

Already-completed overlapping studies were not repeated as the main result: E088 fixed-bank 3-line allocator (historical strict fail), E089 lagged order-statistic dependence, E090 high-hit-tail falsification, E091 dynamic selector, 12/14 balanced rank calibration, and 12/16 serial dependence. Today's structural check is explicitly post-hoc and does not claim a new validated predictive signal.

## 1254 actual delivered portfolio review
Preserved source: `research/weekly_purchase/1254/POST_DRAW_REVIEW_1254_20261213.json`.
- Line hits: [0,0,2].
- Max-hit: 2.
- any2: yes; any3/4/5/6: no.
- Winning-union coverage: 2/6.
- Purchase confirmation: NOT_CONFIRMED.
No line was reconstructed; no historical artifact was modified.

## Strict policy state
- Target 1255 requires cutoff 1254.
- Repository's latest immutable full snapshot remains through 1253; the 1254 row has not yet been committed as a canonical, hash-verified snapshot.
- No strict three-line gate PASS, no freeze/seal, and no prospective confirmation.
- No candidate numbers, TOP30, core/tail, or purchase lines were generated or displayed.
- No DELIVERY_LOG delivery event was created.
- Purchase confirmation remains separate and unconfirmed.

## Decision
The high-half concentration in target 1254 is consistent with ordinary variation at the full-history count level and is not a reason to change candidate or allocator rules. Keep all existing strict gates unchanged. Next operational requirement is to obtain and independently verify the 1..1254 canonical snapshot before any target-1255 cutoff-safe computation.