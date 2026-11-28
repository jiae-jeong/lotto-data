# Lotto Project State — 2026-11-29 (append-only snapshot)

## Source and current cutoff
- Main head before this addendum: `09c67ac963acf797368981d0e1cffe5d6552e001`.
- Canonical `lotto_data.csv` remains unchanged at cutoff 1251; raw SHA-256 `2017cf2b76454011bf11567a40a491311bedcdf6aaf47179beba5cb399c30cb9`, Git blob `be2fa07921a92f335aeb6e715b4f40098e297834`.
- New separately versioned snapshot `data/snapshots/lotto_data_through_1252_20261129.csv`: 1,252 contiguous rounds, SHA-256 `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`. 1252 result is secondary-cross-checked against Yonhap and Newsis; direct official API retrieval was not achieved.
- For target 1253, data cutoff is 1252. Do not silently substitute the unchanged canonical 1251 file.

## Active purchase policy and strict status
- From target 1251 onward: exactly three six-number lines.
- Strict gate unchanged: all four geometry-matched Bonferroni-adjusted moving-block CI lower bounds >0; family alpha .05 / per-metric .0125; any2-positive non-overlapping 50-target block share >=.65; retain remainder; nested/rolling cutoff-safe validation; multiplicity/selection-bias control; prospective confirmation.
- Target 1252 historical gate remains NOT_READY / STRICT FAIL. E045 cutoff mismatch is failed; max-hit/any2/any3/union CI, block share and prospective confirmation were unevaluated. No ready file or Thursday seal.
- Prospective minimum target count and completion rule remain unspecified. Do not invent or borrow the separate 200-target rule.
- No candidate values, TOP30, core/tail or purchase lines are emitted before verified STRICT PASS. No random fallback.

## New E086 post-draw diagnostic
- Pre-draw artifact: `research/weekly_purchase/1252/RESEARCH_SELECTED_LINES_1252_20261127.json`, blob SHA `33d6313347d8652b3ef5d0e0bcb6a558de745570`, generated 2026-11-27 13:47 KST, cutoff 1251.
- Frozen E054 model blob SHA `3a660b23fc7b74a474cfbc984e7231f33e16d595`; E045 allocator blob SHA `ea74fb93f9e5704810a0d51b9a08b49f29fa3513`.
- Replayed frozen formula and selector; HHI/regime/exposure metadata matched and saved three-line artifact reproduced exactly.
- Candidate recall@10/15/20/25/30: 1/6, 2/6, 2/6, 3/6, 4/6. TOP30 count equals uniform-random expected count 4 in this one target.
- Sequential stage-pool decomposition: 4/6 winners reached at least one top-16 pool; 2 selected; 2 reached but not selected; 2 never reached.
- Portfolio line hits 1/1/0, max-hit 1, any2+ and any3+ absent, union coverage 2/6. Exact union18 null expected max-hit 1.5143, any2 47.4976%, any3 7.1355%, expected union coverage 2.4. Single target only; no CI/block inference.
- E086 is retrospective diagnosis of a pre-draw saved artifact, not prospective confirmation. No model/allocator promotion.

## Delivery and purchase provenance
- 1251 artifact and ledger match; outcome 1/1/0, max-hit 1, union 2/6; purchase not confirmed.
- 1252 artifact commit `1fde63b85aff9b3dc65bcb69a9d49284b0467746` and DELIVERY_LOG event exist. Actual chat display is not independently verified. Purchase confirmation registry remains empty (0).
- No new delivery event was appended in this run; no recommendation lines were displayed.
- Original artifacts and DELIVERY_LOG remain immutable.

## Carry-forward
- V54/V83/V84/V85/V86 all strict FAIL; V54 last-48 any2 delta -0.105309.
- H1250-A/B preregistration and implementation remain historical five-line work; no dispatch run or external nested result. Not transferable to the three-line policy.
- E043/E049 separate five-line prospective branch has missing pre-draw freezes for 1247–1251; not transferable.
- E085 guard tests passed 10/10 but are not integrated into delivery entrypoints.
- Next: use cutoff 1252 snapshot for target 1253, keep candidate and allocator stages separate, preserve all strict thresholds, and resolve prospective completion policy only through a separately approved versioned policy decision.
