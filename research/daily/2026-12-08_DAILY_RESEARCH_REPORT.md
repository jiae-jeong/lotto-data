# Daily Lotto Research — 2026-12-08

## Classification
NEW STUDY: provenance-chain failure decomposition and append-only repair for target 1254 input.
MAINTENANCE/RECHECK: latest workflow status, canonical/snapshot identity, prior recommendation and error-note records.
Strict three-line policy: NOT_READY pending full compute and all gates.

## MASTER and prior evidence
Read:
- LOTTO_PROJECT_PROTOCOL.md (blob e3087e15499a0247afb7abce82dd0781f8b4231e)
- AGENTS.md (blob bedd02c6a6be1df60f6ba61b2de1845c3daf4fd2)
- research/weekly_purchase/1250/REMEDIATION_PLAN_2026-11-06.md (blob 4017ba64479b6b0b132aae386ae453c583458937)
- H1250 preregistration and V2
- target-1253 original E054/E045 and balanced correction artifacts
- target-1253 error-note review and DELIVERY_LOG.

H1250-A/B remain five-line historical studies. Their strict results are not transferable to the three-line policy. The preregistration status remains implementation pending in the fetched source; no external nested completion artifact was verified in this run. Historical 1244-1249 material is not untouched/prospective.

## Latest workflow forensic audit
Latest observed scheduled run before this repair:
- run 47775977961, workflow daily-lotto-master-v5, commit 55b5a38691d1a69dbd332c2da65f600ddab25444
- conclusion FAILURE
- compile and policy tests passed
- freshness step failed; full master, candidate recall, protocol recovery, strict validation, and artifact preservation were skipped
- exact exception: expected exactly one provenance record for cutoff 1253; found 0.
The run did not calculate current candidate/allocator metrics.

## New study: provenance chain reconstruction
Repository directory inventory showed:
- cutoff-1251 SOURCE record exists
- cutoff-1252 SOURCE record exists
- cutoff-1253 CSV snapshot exists, Git blob 0bc9c0a44d4dc7511f3e052e03958267577256dd, but its matching SOURCE record was absent.
- canonical lotto_data.csv Git blob is 80367b9623e021250c58f197865ecff2b2a128f2, identical to the cutoff-1252 snapshot blob.
- cutoff-1252 SOURCE metadata records SHA-256 404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1, 1,252 rows, cutoff 1252.
- cutoff-1253 snapshot's previously recorded SHA-256 is a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644; byte count 43,557; 1,253 rows; rounds 1..1253.
- immutable target-1253 review records official Donghaeng QR and independent Yonhap/Newsis corroboration, agreement true; winning numbers 6,12,16,20,32,41; bonus 18.

Repair performed:
- Added data/snapshots/lotto_data_through_1253_20261205_SOURCE.json as a new append-only file.
- Its canonical_source binds exactly to current canonical blob/hash/row count/cutoff (1252).
- Its snapshot section binds to the existing cutoff-1253 CSV path/hash/bytes/rows/range.
- It records official QR plus Yonhap corroboration and the immutable target-1253 result.
- Re-fetched the new record after commit and verified the returned content and blob SHA 3646347aa2c994274e032c15e92e1748f803e5af.
- Commit: df8028b992c59a3bf7c74b4f4c395982acaf9665.

This is a provenance-registration repair, not a claim that the full overlay or downstream workflow has executed successfully. No canonical CSV, prior snapshot, prior provenance file, recommendation artifact, error note, or DELIVERY_LOG was modified.

## Failure-mode finding
The helper's exact-one provenance guard is appropriate and must remain fail-closed. The concrete blocker was missing metadata for an already preserved cutoff-1253 snapshot, not an absent snapshot or demonstrated row corruption.
Existing overlay tests cover exact overlay/restore, snapshot hash mismatch, and no-overlay-current behavior. They do not visibly include explicit missing-provenance and duplicate-provenance regression cases. These tests were inspected but not modified or executed in this run.
The provenance record was added only after matching existing immutable evidence; no source URLs or draw data were invented.

## Target 1254 status
- Current known completed draw: 1253 (2026-12-05)
- target: 1254
- cutoff: 1253
- cutoff-1253 snapshot SHA-256: a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644
- source metadata blob SHA: 3646347aa2c994274e032c15e92e1748f803e5af
- data integrity: preserved snapshot's recorded validation passes; provenance record now exists and is re-readable.
- overlay execution after repair: NOT RUN
- full DAILY MASTER: NOT RUN after repair
- candidate_recall@K: NOT CALCULATED
- max-hit/any2/3/4/5/6, union coverage: NOT CALCULATED
- target-specific overlap geometry/exact geometry-matched null/matched random: NOT CALCULATED
- nested/rolling walk-forward and Bonferroni-adjusted CIs: NOT CALCULATED
- 50-target block stability: NOT CALCULATED
- prospective confirmation: NOT MET; minimum target count/completion rule remains unspecified in authoritative policy.
- freeze/seal: NONE
- candidate numbers/TOP30/core-tail/three purchase lines: NOT generated or displayed.

## Historical delivery preservation
Target-1253 records remain unchanged:
- E054/E045 original: line hits 1/1/0, max-hit 1, any2 false, union coverage 2.
- balanced correction: line hits 1/2/1, max-hit 2, any2 true, union coverage 4.
- neither achieved any3; actual purchase remains NOT_CONFIRMED.
No new delivery event was created and no purchase was inferred.

## Next execution
1. On the next scheduled workflow run, verify exactly one cutoff-1253 SOURCE record is discovered and overlay preparation succeeds.
2. Verify the canonical file is restored byte-for-byte after the overlay.
3. Add/execute explicit missing and duplicate provenance regression tests before treating this path as fully hardened.
4. Require the full DAILY MASTER and separate candidate-recall stage to complete.
5. Evaluate the three-line strict metrics against target-specific exact geometry-matched nulls; preserve all strict thresholds and report any failed gate.
6. Do not freeze or publish any numbers unless every mandatory condition passes.

## Integrity and non-mutation
Only a new provenance JSON was added. Existing source history remains append-only. No model/code SHA was changed. This run produced a new implementation/data-lineage correction, but no predictive-performance result.
