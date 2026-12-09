# Daily Lotto Research — 2026-12-10

## NEW STUDY: adjacent-draw winning-number overlap distribution

Question: across the complete verified history through draw 1253, does the count of main numbers repeated from the immediately preceding draw depart from the exact independent-uniform 6/45 hypergeometric reference?

This is a new raw-outcome diagnostic, not a candidate selector and not purchase-policy evidence. It is exploratory and was not preregistered; nominal p-values are descriptive because adjacent transition observations share draws and therefore are not independent.

### Data and source integrity
- Immutable source: `data/snapshots/lotto_data_through_1253_20261205.csv`
- Git blob: `0bc9c0a44d4dc7511f3e052e03958267577256dd`
- SHA-256: `a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644`
- Nonblank records: 1,253; rounds exactly 1..1253; one trailing blank physical line was ignored; 1,252 adjacent transitions.
- Each record has six main numbers and a bonus field. The overlap calculation uses only no1..no6.
- Latest draw 1253 (2026-12-05): 6,12,16,20,32,41; bonus 18. Official Donghaeng Lottery QR result and Yonhap report agree: https://qr.dhlottery.co.kr/?v=1253q061216203241q061216203241q061216203241q061216203241q061216203241161958328614540157 and https://www.yna.co.kr/view/AKR20261205051600002

### Calculation
For each t=2..1253, compute |W_t intersect W_(t-1)|. Under independent uniform 6-of-45 draws, this has Hypergeometric(N=45,K=6,n=6), mean 0.8. Bins are 0, 1, 2, and 3+.

| Overlap | Observed | Expected under hypergeometric |
|---|---:|---:|
| 0 | 483 | 501.507 |
| 1 | 532 | 531.007 |
| 2 | 211 | 189.645 |
| 3+ | 26 | 29.840 |
| Total | 1,252 | 1,252 |

- Observed mean overlap: 0.825879
- Exact null mean: 0.800000
- Difference: +0.025879
- Descriptive mean z: +1.1681; nominal two-sided p=0.2428
- Grouped chi-square: 3.5836, df=3; nominal p=0.3101

### Interpretation
The history has a small positive point difference in adjacent-draw overlap, but neither descriptive test rejects the independent-uniform reference. The 2-overlap bin is above its expected count, while zero-overlap is below; the grouped distribution test remains unremarkable. Because transition observations overlap in their underlying draws, these nominal p-values are not confirmatory and should not be used as predictive evidence. No number-level or next-draw rule is inferred.

### Maintenance and purchase-policy audit
- Latest GitHub scheduled MASTER run inspected: run 48288421009, daily-lotto-master-v5, completed success; head commit 26ea7a5c31ea1598b36743d908911e6c9b469990. All 13 compute/preservation steps completed; this is execution success, not protocol or predictive PASS.
- Its full research report/verification is PARTIAL: legacy A/C/contrarian source implementations were not recovered/executed; external two-source crosscheck and historical error-note closed loop are incomplete. The three-ticket policy is not evaluated by the five-ticket diagnostic.
- Latest target-1254 gate file remains NOT_READY. Data cutoff 1253, 1,253 rows, data SHA above; E045 evidence is stale at cutoff 1250. All four strict CI metrics and the 50-target any2 block share are unevaluated at cutoff 1253; prospective confirmation remains unspecified. No freeze/seal.
- Historical E045 cutoff-1250 evidence itself failed: max-hit delta -0.022492 (adjusted CI -0.083668..+0.032803); any2 delta -0.007917 (CI -0.045564..+0.028553); any3 delta -0.012531 (CI -0.036061..+0.006293); union coverage delta -0.016471 (CI -0.123529..+0.069412); positive any2 50-target block share 0.470588. This is five-line historical evidence, not a 3-line PASS.
- 1253 delivery records and error notes were not altered. Purchase confirmation registry remains empty. No numbers were displayed; DELIVERY_LOG was not changed.

## Decision
1254 strict status remains NOT_READY. No candidate numbers, TOP30, core/tail, or purchase lines are emitted. No random fallback. This study does not change model weights or the purchase allocator.

## Reproducibility
- Calculation code: `research/daily/2026-12-10_adjacent_draw_overlap_audit.py`
- Data SHA-256: `a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644`
- Script uses exact hypergeometric probabilities, 0/1/2/3+ binning, and scipy chi-square/normal survival functions.
