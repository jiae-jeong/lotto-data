# Lotto Project State — 2026-12-01 (append-only snapshot)

## Data and provenance
- Target 1253 cutoff 1252; validated snapshot `data/snapshots/lotto_data_through_1252_20261129.csv`, 1,252 rows, SHA-256 `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`, Git blob `80367b9623e021250c58f197865ecff2b2a128f2`.
- Canonical `lotto_data.csv` remains at cutoff 1251 and is unmodified. The 1252 snapshot is a separate append-only file.
- Direct Donghaeng Lottery API retrieval was not accessible; 1252 was cross-checked from operator-attributed Yonhap and Newsis reports.
- All 1,252 rounds contiguous; no missing/duplicate/invalid rows. Two blank physical lines were ignored by parser only.

## H1250 remediation
- Read `research/weekly_purchase/1250/REMEDIATION_PLAN_2026-11-06.md`, H1250-A/B V2 preregistration, workflow post-registration audit, exact conditional-null audit, and V54~V86 failure audit.
- H1250 prereg cutoff 1249 prefix SHA `a5996af8b842799d777beae0abeef9767f79726870e4d78d6683dfb0fe4802e7` independently matches current canonical prefix.
- Implementation SHA `a7a7d7792c7ba84a1c12699f53d8a3f4009d8a66`; five frozen dependency SHAs matched.
- Workflow audit found no V2 dispatch; external nested validation result is absent. H1250-A/B remain frozen five-line historical studies and are not eligible for three-line readiness.

## Current policy and target
- From target 1251 onward: exactly three lines of six; previous five-line outputs remain history only.
- Target 1253 remains NOT_READY / STRICT FAIL. Prospective minimum target count and completion rule are unspecified; do not invent.
- No strict-pass-ready, freeze/seal, candidate values, TOP30, core/tail or purchase lines emitted. No random fallback.
- Purchase confirmation registry has 0 confirmed purchases. Delivery events are not purchase evidence.

## E087 / E088
- E087 candidate-margin regime: no candidate regime edge; independent reproduction matched 652/652. Not prospective.
- E088 preregistration `b63f026f62eb1ab73371c7ee7155272863377e5d`; pre-execution PRNG repair addendum `75375e9ec79b33e5a5c03593e1c5d6907c0bc6d2`; corrected runner `3a714ff784165185a7a1b82fa468a1719ed6e8f0`.
- E088 evaluated 401..1252 (852 targets) with fixed E054 candidate score, TOP30 bank, corrected E045 allocator, exact disjoint-union18 null, 120 same-bank random portfolios/target, 4,000 moving-block bootstrap replicates and 50-target blocks plus final 2-target remainder.
- E088 strict historical gate FAIL; any2 positive block share 7/18 = 38.89%; no candidate/allocator promotion; no prospective confirmation.
- Independent ledger/inference reproduction: 852 rows and sequence; all 13 bootstrap intervals match; SHA manifest 6/6; zero geometry/candidate-bank violations. This is not a second full model rerun.
- Calculations ran in available V8 runtime; pinned Node runner was not executed in native Node/GitHub Actions.

## Historical delivery and error notes
- 1251 and 1252 original delivery artifacts and error notes preserved; no source lines reconstructed or mutated.
- Both reviews record line-hit distribution 1/1/0, max-hit 1, no any2+, union coverage 2/6; purchase confirmation remains NOT_CONFIRMED.
- 1252 delivery log event exists, but actual chat display was not independently verified. Delivery log and purchase registry were not changed in this run.

## Next
- No historical tuning from E088. Continue only with an independent preregistered research question or operational validation.
- Keep 1253 NOT_READY until every strict gate and a separately specified prospective confirmation rule are satisfied.
