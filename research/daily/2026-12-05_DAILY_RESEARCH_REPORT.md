# Daily Lotto Research — 2026-12-05

## 1. Today's new study: E090 high-hit-tail falsification

Research question: do any of the three recovered successor single-ticket models improve the 3+ or 4+ hit tail over the exact uniform 6-of-45 baseline after family-wise correction?

This is a new study under AGENTS research priority 3. It is distinct from the 2026-12-04 validation whose primary inferential endpoints were mean hits and 2+; E090 preregistered only the 3+ and 4+ tail endpoints for each of three fixed models (six tests total).

### Frozen design
- Preregistration: `research/weekly_purchase/1253/E090_SUCCESSOR_HIGH_HIT_TAIL_FALSIFICATION_PREREG_20261205.json`
- Source: `analysis/2026-12-04/MASTER_FULL_V5_113319_065265/AC_CONTRARIAN_WALKFORWARD.csv`
- Source blob: `a7f1e73790c1775c0207dd3b9c3943c7375c5775`
- Linked draw-data SHA-256: `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`
- Targets: 201..1252, 1,052 targets per model.
- Models: A_v2, C_v2, contrarian_v2.
- Target t uses training through t-1.
- 21 non-overlapping 50-target blocks; final 2-target remainder retained.
- 5,000 moving-block bootstrap replicates; seed 20261205090.
- Six primary tests, Bonferroni alpha 0.0083333333 per test.
- Exact uniform baseline: P(3+) = 0.0238340785703; P(4+) = 0.00139348267539.

## 2. Results

| Model | Observed 3+ | 3+ delta vs exact | Adjusted 3+ CI | Positive blocks |
|---|---:|---:|---:|---:|
| A_v2 | 2.8517% | +0.4683 pp | -0.7674 to +1.7991 pp | 9/21 (42.86%) |
| C_v2 | 2.6616% | +0.2782 pp | -0.8625 to +1.4189 pp | 8/21 (38.10%) |
| contrarian_v2 | 2.7567% | +0.3732 pp | -0.8625 to +2.0843 pp | 8/21 (38.10%) |

| Model | Observed 4+ | 4+ delta vs exact | Adjusted 4+ CI | Positive blocks |
|---|---:|---:|---:|---:|
| A_v2 | 0.1901% | +0.0508 pp | -0.1393 to +0.4310 pp | 2/21 (9.52%) |
| C_v2 | 0.1901% | +0.0508 pp | -0.1393 to +0.4310 pp | 2/21 (9.52%) |
| contrarian_v2 | 0.0000% | -0.1393 pp | -0.1393 to -0.1393 pp | 0/21 (0.00%) |

Descriptive 5+ and 6+ rates were zero for all three models. Their mean hits and 2+ rates are retained in RESULTS.json as descriptive fields only.

### Interpretation
- All three 3+ point estimates were above the exact uniform rate, but every Bonferroni-adjusted lower confidence bound was below zero.
- The 4+ evidence is sparse and unstable: two models had two positive blocks out of 21; contrarian_v2 had none.
- No model meets the pre-registered evidence rule for a 3+ or 4+ edge.
- This is a historical diagnostic on previously inspected targets, not a clean holdout or prospective confirmation.
- Single-ticket successor evidence cannot qualify the distinct three-line purchase portfolio.

## 3. Integrity and reproduction

- 1,052 target rows per model; no missing or duplicate target/model rows.
- Target range contiguous 201..1252.
- Training cutoff mismatches: 0.
- Ticket shape/range/uniqueness errors: 0.
- Stored hit ledger was used; this run independently recomputed the inference from the per-target hit counts, not the entire upstream model prediction or draw-hit pipeline. That limitation is explicit in VERIFICATION.json.
- Independent inference and ledger checks: PASS.
- No candidate values, TOP30, core/tail, or purchase lines emitted.
- No DELIVERY_LOG event created in this run; purchase confirmation remains separate.

## 4. Maintenance/recheck: current MASTER and 1253 readiness

The repository's latest scheduled full MASTER run was GitHub Actions run 47325292759 on 2026-12-04. Its 13 substantive workflow steps completed successfully, including the temporary validated-snapshot overlay, full DAILY MASTER compute, candidate recall, strict validation, and canonical CSV restoration. Earlier freshness failures were superseded by this successful run; the previous conversational claim that the latest run was still failing is outdated.

The resulting MASTER_FULL_V5 report is PARTIAL, not complete:
- successor walk-forward targets: 1,052; leakage failures: 0;
- exact single-ticket uniform baseline and 1,052,000 five-ticket research random bundles were calculated;
- original legacy A/C/contrarian integrated sources remain unrecovered and are not replaced by A_v2/C_v2/contrarian_v2;
- five-ticket research outputs are historical research only and do not qualify the 3-line policy.

Target-1253 MODEL_GATE remains NOT_READY:
- data cutoff 1252, 1,252 rows, SHA unchanged;
- latest E045 three-line evidence is stale at cutoff 1250;
- max-hit, any2, any3, union coverage, positive-block share, and prospective confirmation are unevaluated for the current cutoff;
- no final freeze/seal is allowed.

The repository DELIVERY_LOG already contains two 2026-12-04 target-1253 research-selected display events; both are preserved append-only and purchase remains NOT_CONFIRMED. The purchase-confirmation registry still has zero confirmed purchases. No new numbers were displayed in this run.

## 5. Draw timing and data cutoff

As of 2026-12-05 08:46 KST, round 1253 had not yet been drawn; published schedule pages show the draw for 2026-12-05 at approximately 20:35 KST. Therefore the correct current cutoff remains 1252. Do not append a result or update the snapshot until the official result is available and cross-checked.

## 6. Decision

E090 is complete as a historical high-hit-tail falsification. No successor model is promoted. The 1253 three-line policy remains NOT_READY; no strict PASS, freeze/seal, candidate display, or purchase recommendation is created.

Append-only outputs:
- preregistration: `research/weekly_purchase/1253/E090_SUCCESSOR_HIGH_HIT_TAIL_FALSIFICATION_PREREG_20261205.json`
- results: `analysis/2026-12-05/E090_SUCCESSOR_HIGH_HIT_TAIL_FALSIFICATION_v1/RESULTS.json`
- verification: `analysis/2026-12-05/E090_SUCCESSOR_HIGH_HIT_TAIL_FALSIFICATION_v1/VERIFICATION.json`
- completion: `research/weekly_purchase/1253/E090_COMPLETION_20261205.json`
