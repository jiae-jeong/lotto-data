# Friday 1253 Reproduction Audit — 2026-12-04

## Execution mode
FRIDAY_REPRODUCTION_ONLY. No new model search, candidate generation, score tuning, allocator tuning, or random fallback was run.

## MASTER and historical controls re-read
- `LOTTO_PROJECT_PROTOCOL.md` blob: `e3087e15499a0247afb7abce82dd0781f8b4231e`.
- `AGENTS.md` blob: `bedd02c6a6be1df60f6ba61b2de1845c3daf4fd2`.
- `research/weekly_purchase/1250/REMEDIATION_PLAN_2026-11-06.md` blob: `4017ba64479b6b0b132aae386ae453c583458937`.
- H1250-A/B remain historical five-line research; V2 dispatch and external nested results remain absent. No five-line result is eligible for target 1253 three-line readiness.
- E088 completion blob: `78c701c318064041e396a7f94f73f93c046edc04`; historical strict gate FAIL; any2-positive 50-target block share 7/18 = 0.3888888889; prospective rule remains unspecified; no candidate/allocator promotion.
- E089 completion blob: `0e6c85fc55fece74b8a472850e0ca2c2d87c56e0`; historical lag-1 diagnostic only, maxT p=0.6347; it did not evaluate the purchase strict gate and is not prospective confirmation.
- Target-1253 cutoff snapshot remains `data/snapshots/lotto_data_through_1252_20261129.csv`, 1,252 rows, SHA-256 `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`, Git blob `80367b9623e021250c58f197865ecff2b2a128f2`.
- Canonical `lotto_data.csv` remains cutoff 1251; it was not modified.
- Historical delivery artifacts for 1251 and 1252 were read from their original paths and preserved. The 1252 event's displayed lines are historical and are not a target-1253 seal.
- `research/PURCHASE_CONFIRMATION_REGISTRY.json` blob `a6eadb56302487267d6cc5373f020361930a63d0` contains an empty `confirmed_purchases` array.
- `research/DELIVERY_LOG.md` was read. No new numbers were displayed in this run, so no delivery event was appended. Purchase confirmation remains a separate ledger.

## Friday reproduction decision
The required Thursday target-1253 three-line freeze/seal artifact was not found. The following expected artifacts returned NOT_FOUND:
- `research/weekly_purchase/1253/THURSDAY_READINESS.json`
- `research/weekly_purchase/1253/FREEZE_SEAL_20261203.json`
- `research/weekly_purchase/1253/FINAL_3_LINE_ARTIFACT.json`

Therefore there is no sealed three-line payload, code/data binding, or exact payload to reproduce. Friday reproduction is BLOCKED by missing Thursday seal; no substitute was generated. This is NOT_READY, not a PASS and not a purchase recommendation.

## Strict gate
- Candidate selection: E088 historical strict FAIL.
- Allocator/portfolio: E088 historical strict FAIL.
- any2-positive 50-target block share: 38.89%, below 65%.
- max-hit, any2, any3, and union-coverage adjusted CI lower bounds: not all strictly positive.
- Prospective confirmation: not satisfied; the minimum target count and completion rule are still unspecified in MASTER.
- No leakage/freeze condition can convert a historical diagnostic into prospective evidence.

## Mutations
No original recommendation, error note, data snapshot, canonical CSV, model, DELIVERY_LOG, or purchase-confirmation record was modified. No candidate values or purchase lines were generated or displayed. This audit is append-only.

## Next eligible action
On the next research day, resolve the MASTER-specified snapshot input-path defect through a verified ephemeral snapshot overlay with backup/restore and regression tests, then continue only under a newly frozen, cutoff-safe specification. Do not retroactively create a Thursday seal.
