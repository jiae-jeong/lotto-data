# Daily Lotto Research — 2026-12-11

## NEW STUDY: cross-model sign consistency of marginal signal ablations

Question: among the existing cutoff-safe A_v2, C_v2 and contrarian_v2 ablations, which tested signal has the most consistent marginal direction across distinct model families? This is a new cross-model synthesis of the latest frozen ablation table, not a new training run or a predictive-edge test.

### Inputs and provenance
- Latest repository HEAD inspected: `b72b39e45c9cd173d2a7186ab5996eb7ba2f3956` (2026-12-10 23:28 KST commit).
- Protocol SHA: `e3087e15499a0247afb7abce82dd0781f8b4231e`.
- AGENTS SHA: `bedd02c6a6be1df60f6ba61b2de1845c3daf4fd2`.
- Remediation plan SHA: `4017ba64479b6b0b132aae386ae453c583458937`.
- Source table: `analysis/2026-12-10/MASTER_FULL_V5_142851_823557/AC_CONTRARIAN_SIGNAL_ABLATION.csv`; blob SHA `1ede74bf12fd8de6b85c5dd5a989dcccc3a1240c`.
- Each ablation row has n=1,053 common targets; successor leakage failures recorded by latest full-signal manifest: 0.
- The calculation uses the marginal delta column (full mean hits minus ablated mean hits), with three model families per signal.

### Actual arithmetic

| Signal | A_v2 | C_v2 | Contrarian_v2 | Positive signs | Mean marginal delta |
|---|---:|---:|---:|---:|---:|
| long_frequency | -0.013295 | +0.005698 | +0.000950 | 2/3 | -0.002216 |
| recent_100 | +0.029440 | +0.018044 | +0.013295 | 3/3 | +0.020260 |
| gap | -0.007597 | +0.002849 | -0.023742 | 1/3 | -0.009497 |
| pair | -0.012346 | -0.011396 | +0.009497 | 1/3 | -0.004748 |

### New finding
- `recent_100` is the only one of these four ablated signals with a positive marginal direction in all three model families. Its arithmetic mean marginal delta is +0.020260 hits per evaluated ticket.
- Long frequency is mixed and has a slightly negative mean marginal delta.
- Gap and pair are model-dependent; their average marginal effects are negative and signs disagree across families.
- This supports prioritizing a separately pre-registered recent-100 stability test over promoting gap/pair as universal components. It does not establish that recent_100 is predictive: the three models share data, their tests are not independent, and the four-signal screening creates multiplicity.

### Limits and decision
- No confidence intervals, p-values, multiplicity-adjusted inference, or target-specific three-line portfolio metrics were computed in this synthesis.
- The ablation table's 1,053-target results are historical, already inspected, and cannot be called untouched prospective confirmation.
- No model weights or ranking rules changed. No signal is promoted.
- This is component-signal evidence only; it does not qualify the three-line allocator or the target-1254 purchase policy.

## MAINTENANCE / FRIDAY DELIVERY AUDIT
- Current target: 1254; cutoff: 1253. Latest preserved canonical snapshot is `data/snapshots/lotto_data_through_1253_20261205.csv`, blob `0bc9c0a44d4dc7511f3e052e03958267577256dd`, SHA-256 `a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644`; 1,253 rows through 1253 as recorded in the latest report.
- The latest full-signal scorecard is `analysis/2026-12-10/FULL_SIGNAL_SCORECARD.csv`, blob `3021ced80909adb2d89981df7bd7029766b0a251`.
- The latest B scorecard is `analysis/2026-12-10/MASTER_FULL_V4_142118_028565/B_MODEL_SCORECARD.csv`, blob `b7f29b0d07ad0b3774d415db9e024d9c64797fde`.
- The latest 1254 target-specific freeze/seal and strict three-line verification artifacts were not located in the expected `research/weekly_purchase/1254/` paths. No Thursday frozen artifact was verified.
- The strict-gated 2026-11-21 amendment remains authoritative: no candidate numbers, intermediate lines, or purchase lines may be displayed before strict PASS; Friday may only reproduce the exact Thursday sealed three lines.
- Consequently target 1254 remains NOT_READY / no verified final lines available. No number was displayed, so DELIVERY_LOG was not changed. Purchase confirmation remains separate and unconfirmed.

## NEXT TEST
Pre-register a new recent-100 marginal-signal stability study with fixed formula, target windows, model family, block bootstrap, family-wise correction, and a genuinely future confirmation protocol before inspecting its evaluation outcomes. Keep it separate from candidate selection and the three-line allocator.
