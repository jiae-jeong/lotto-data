# Lotto Project State — 2026-11-30 (append-only snapshot)

## Source and cutoff
- Latest validated snapshot: `data/snapshots/lotto_data_through_1252_20261129.csv`.
- Cutoff 1252, 1,252 contiguous rows, SHA-256 `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`, Git blob `80367b9623e021250c58f197865ecff2b2a128f2`.
- Raw SHA was recomputed in this run and matched source metadata. Two blank physical rows were ignored by the parser; source bytes were not modified.
- Target 1253 uses cutoff 1252. 1252 result is corroborated by operator-attributed Yonhap and Newsis reporting; direct official API retrieval was not achieved.

## Policy and readiness
- From target 1251 onward: exactly three lines, six numbers each. Prior five-line records remain historical only.
- Target 1253 is NOT_READY / STRICT FAIL. Latest E045 evidence is not cutoff-matched to 1252. The target-specific max-hit/any2/any3/union adjusted CIs, any2-positive 50-target block share, and prospective confirmation are not established.
- Prospective minimum target count and completion rule remain unspecified in MASTER. Do not invent or import a separate protocol's count.
- No target-1253 freeze/seal or strict-pass-ready artifact. No candidate values, TOP30, core/tail, or purchase lines emitted. No random fallback.
- Purchase confirmation registry remains empty (0). Delivery is not purchase evidence.

## Prior recommendation and error-note audit
- Target 1251 original recommendation artifact blob SHA `9da6f5760367758896f20f8643c771452e7948cd`; error-note blob SHA `7e8395a448f86ca96c04c32d90beda0c0ab2ea02`. The original artifact was preserved; outcome recorded as 1/1/0 line hits, max-hit 1, no any2+, union coverage 2/6; purchase unconfirmed.
- Target 1252 artifact blob SHA `33d6313347d8652b3ef5d0e0bcb6a558de745570`; metadata was checked without reproducing its line payload. E086 post-draw diagnostic records 1/1/0, max-hit 1, no any2+/any3+, union 2/6. DELIVERY_LOG claim exists, but actual chat display was not independently verified; purchase unconfirmed.
- DELIVERY_LOG and purchase-confirmation registry were not changed.

## H1250 remediation and failure history
- Read `research/weekly_purchase/1250/REMEDIATION_PLAN_2026-11-06.md`, H1250-A/B V2 preregistration, workflow post-registration audit, H1250 exact conditional-null audit, E075 V54–V86 failure audit, latest 1252 MODEL_GATE/STRICT_PASS/FREEZE status, E086 completion, and E085 visibility-guard records.
- H1250-A/B are five-line historical studies; no dispatch or external nested result was found. Not transferable to three-line readiness.
- V54/V83/V84/V85/V86 and E080–E086 statuses remain unchanged. E085 regression tests passed 10/10 but its guard is not integrated into delivery entrypoints.

## E087 candidate margin regime study
- Preregistration: `research/weekly_purchase/1253/E087_CANDIDATE_MARGIN_REGIME_PREREG_20261130.json`, blob SHA `67d07b4c786bbe9f013b857c717f85f069022b4a`.
- Runner: `automation/e087_candidate_margin_regime_v1.js`, blob SHA `0e895afd250ad25fcdf218900de5ec75fdfedc9b`.
- Feature source: `automation/candidate_recall_v1.py`, blob SHA `65d5e68740d09eaa7a8d7e0643ed3ad9c665a014`.
- Training targets 401–600; outer historical targets 601–1252 (652). Every target uses only t−1 data. Training-only median margin threshold 0.00879125192857692; high group 347, low group 305.
- Candidate_recall@30 high−low = +0.4058 pp; Bonferroni 99% CI = [−2.2150, +2.9588] pp; 8/13 full 50-target blocks positive. All K=10/15/20/25/30 adjusted intervals include zero.
- Independent algebraic reproduction matched all 652 target rows exactly, with zero mismatches. This verifies implementation only; it is not new predictive evidence.
- E087 is candidate-stage historical diagnostic only. Portfolio metrics were not evaluated within E087; no candidate model or allocator promoted; no prospective confirmation.

## Daily outputs
- E087 report and results: `analysis/2026-11-30/E087_CANDIDATE_MARGIN_REGIME_3LINE_v1/`.
- Independent reproduction: `analysis/2026-11-30/E087_CANDIDATE_MARGIN_REGIME_3LINE_v1/INDEPENDENT_REPRODUCTION.json`.
- Main output manifest: `analysis/2026-11-30/E087_CANDIDATE_MARGIN_REGIME_3LINE_v1/SHA256_MANIFEST.json`.
- Independent reproduction manifest: `analysis/2026-11-30/E087_CANDIDATE_MARGIN_REGIME_3LINE_v1/INDEPENDENT_REPRODUCTION_MANIFEST.json`.
- Completion: `research/weekly_purchase/1253/E087_COMPLETION_20261130.json`; reproduction addendum: `research/weekly_purchase/1253/E087_REPRODUCTION_ADDENDUM_20261130.json`.
- Daily report: `research/daily/2026-11-30_DAILY_RESEARCH_REPORT.md`.
- Queue addenda: `automation/research_queue_v2_addendum_20261130.json` and `automation/research_queue_v2_addendum_20261130_E087_REPRODUCTION.json`.
- Existing source records, recommendation artifacts, error notes, DELIVERY_LOG, and purchase-confirmation registry remain immutable.

## Execution limitation
- The frozen runner logic was executed in the available JavaScript isolate; GitHub Actions/Node dispatch was not available. A separately simplified algebraic implementation reproduced all saved per-target metrics. The standalone Node checker is preserved for a future native-runtime run.
