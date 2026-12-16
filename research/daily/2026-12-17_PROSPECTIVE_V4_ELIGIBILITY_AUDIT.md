# 2026-12-17 — Prospective V4 eligibility and evidence-coverage audit

Classification: NEW STUDY / prospective-integrity audit (not a predictive backtest)
Target in current weekly policy: 1255; current cutoff must be 1254.
Repository: jiae-jeong/lotto-data, main as read during this audit.

## Question
Does the frozen prospective_v4 design still have a complete, eligible future holdout path after the observed draw sequence, and is the canonical input current enough for target 1255?

## Sources actually read
- LOTTO_PROJECT_PROTOCOL.md (blob e3087e15499a0247afb7abce82dd0781f8b4231e)
- AGENTS.md (latest main)
- research/weekly_purchase/1250/REMEDIATION_PLAN_2026-11-06.md (blob 4017ba64479b6b0b132aae386ae453c583458937)
- research/DELIVERY_LOG.md (blob 50c62d3a09e7bc00bb72fe9361b0672e0f4bab9d)
- research/prospective_v4/PROSPECTIVE_PROTOCOL_V4.md (blob 6cb315658ca147113e8af222d5a49efd7b57aec0)
- research/prospective_v4/V4_FREEZE_SEAL.json (blob d2058792b08e9a57165a90c887908c5226fe3545)
- research/prospective_v4/SHA256_MANIFEST_V4.csv (blob 24289bc4ebf24c0e13ac5af658841f1491e05915)
- research/prospective_v4/predictions/1245/README_1245_V4.md (blob 4bc8af99c1b8a9dd6b722b4b71a9b92038bcd3e7)
- research/prospective_v4/predictions/1245/PREDICTION_SEAL_1245_V4.json (blob d8aaf193af2ae68ae7f744309a02318f369a8f90)
- research/prospective_v4/predictions/1245/VERIFICATION_1245_V4.json (blob fbdff1e235ce51c64d04a752c708b1a8b69fd6aa)
- research/weekly_purchase/1254/STRICT_PASS_STATUS_1254_20261211.json (blob d14d8aa16066b1a1f528033d7b5459022e1e89be)
- research/weekly_purchase/1254/POST_DRAW_REVIEW_1254_20261213.json (blob b4e11a85a1556cdb579c876063589cc246c7f719)
- research/PURCHASE_CONFIRMATION_REGISTRY.json (blob a6eadb56302487267d6cc5373f020361930a63d0)
- E091 results (blob 2906996fd33dc4b860310116d5afb252b8aa1947)
- E090 completion (blob b169eb5e640d87f561667b22a4e3e26a35082344)

## Findings
1. V4 froze cutoff 1244 and intended a fixed confirmatory horizon 1245–1444 (200 targets; four fixed 50-target blocks). Protocol explicitly says missing pre-draw registrations are missing observations and the horizon must never be shifted or retroactively reconstructed.
2. The current main tree contains a V4 prediction directory only for target 1245. No target-specific V4 pre-draw prediction directories exist for 1246–1254. Therefore registered prediction coverage within the intended first 10 targets is 1/10 (10%); 9/10 are missing. The 200-target endpoint cannot be claimed complete. The 1245 README says independent pre-draw publication eligibility is external and not established by Git commit timestamps alone.
3. The V4 seal itself records status NEW_PROSPECTIVE_FREEZE_CREATED_NOT_YET_REMOTE_VERIFIED and pre-draw eligibility PENDING_EXTERNAL_CONFIRMATION. The 1245 prediction is REGISTERED_UNEVALUATED; verification establishes determinism and artifact consistency, not independent publication deadline proof or predictive validity.
4. The canonical root lotto_data.csv currently has 1,252 contiguous rounds (header plus 1,252 records; last row 1252). It is stale for target 1255, whose required cutoff is 1254. This audit did not alter the original CSV or synthesize missing rows.
5. Official-source cross-check: 1254 was drawn 2026-12-12 with main numbers 24,33,36,39,41,43 and bonus 23; Yonhap reports the result. The repository's preserved 1254 post-draw review matches this result. 1255 is scheduled for 2026-12-19. This audit does not use the 1254 result as an input to any pre-draw prediction.
6. Target 1254 status remains NOT_READY: strict portfolio false; max-hit, any2, any3, union coverage adjusted intervals and any2 block share were unevaluated; prospective confirmation unspecified; no freeze allowed. Historical E045 evidence at cutoff 1250 failed all four metric lower-bound gates and had positive any2 block share 47.06%, below 65%.
7. E091 dynamic model selection is already completed and explicitly exploratory/post-hoc; its trailing-window selector had no advantage over the 0.8 uniform single-ticket mean. It is not repeated or re-labelled confirmatory here.
8. Purchase confirmation registry has zero confirmed purchases. Displayed recommendations and post-draw comparisons remain distinct from purchase evidence.

## New result / decision
- V4 original confirmatory horizon: NOT COMPLETE and cannot be retroactively repaired.
- V4 pre-draw eligibility for targets 1246–1254: missing in repository; do not recreate.
- Current canonical source readiness for target 1255: FAIL (max round 1252 vs required cutoff 1254).
- Current three-line strict purchase readiness: NOT_READY; no strict PASS or freeze/seal.
- No candidates, TOP30, core/tail list, or purchase lines generated or displayed.
- No DELIVERY_LOG event added because no numbers were displayed.
- No purchase confirmation inferred.

## Next test
Create a new prospective version only under a new preregistered version identifier and a genuinely future target, after the canonical source is updated from official results and independently cross-checked. The old V4 horizon remains immutable and incomplete. Before any target-1255 work, restore source coverage through 1254 as a new immutable snapshot, verify 1..1254 continuity/range/bonus/date/hash, and require a new pre-draw prediction artifact plus independent pre-draw publication evidence. Keep strict three-line gates unchanged.

## Integrity
This is an append-only audit report. No historical recommendation, source CSV, registry, freeze, seal, or delivery log was modified.
