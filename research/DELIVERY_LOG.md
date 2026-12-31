# DELIVERY_LOG — append-only delivery and review ledger

This ledger records combinations displayed to the user, whether or not they were labeled strict-pass or later confirmed as purchased. A displayed combination is not evidence of purchase. Historical coverage before the entries below is not claimed complete.

## Event 2026-11-06 — target round 1249
- Delivery evidence: assistant response in the conversation dated 2026-11-06 titled “1249회 로또 5줄”; displayed five six-number lines and described them as calculation candidates. The response explicitly stated that the strict PASS gate had not passed.
- Displayed status: `INTERMEDIATE_CANDIDATE_DISPLAYED_NOT_FINAL`.
- Strict validation status at delivery: FAIL / not strict PASS.
- Candidate source/model context: identical line set was emitted by the stored V83 and V84 candidate studies; not a frozen champion and not a sealed final purchase artifact.
- Selection rationale stated at delivery: V83/V84 candidate outputs were identical; supplied as a provisional five-line calculation candidate only, not promoted to PASS.
- Exact displayed lines (preserved verbatim):
  1. 5, 11, 15, 17, 30, 35
  2. 1, 13, 25, 27, 41, 45
  3. 3, 6, 19, 20, 32, 38
  4. 4, 12, 21, 29, 33, 40
  5. 23, 24, 34, 36, 37, 43
- Purchase confirmation: `NOT CONFIRMED`; no receipt or user confirmation is recorded.
- Post-draw comparison: 1249 winning main numbers were 2, 11, 16, 25, 34, 35 (bonus 14). Per-line main-number hits: 2, 1, 0, 0, 1. Portfolio unique-number union coverage: 4/6. Portfolio max-hit: 2. Any2+: yes. Any3+: no. These are descriptive post-draw results for the displayed candidate only, not evidence of predictive edge.
- Provenance caveat: this event is reconstructed from the conversation record visible in the 2026-11-13 automation context; no original sealed delivery artifact or purchase receipt was found for this event.


## Event 2026-11-13 — target round 1250
- Delivery evidence: current conversation dated 2026-11-13; user explicitly requested five lines after verification and assistant displayed the five lines below.
- Displayed status: `INTERMEDIATE_CANDIDATE_DISPLAYED_NOT_STRICT_PASS`.
- Strict validation status at delivery: `STRICT_PASS_NOT_READY`; `strict_portfolio_pass=false`.
- Candidate source/model: `ADAPTIVE_FIVE_ROLE_NONRANDOM_PORTFOLIO_V9`, created 2026-11-12, target 1250, data cutoff 1249.
- Source artifact: `analysis/2026-11-12/FIVE_ROLE_RESEARCH_1250_V9.json`; blob SHA `3336e50b97188c7c644c52402a90eaf7c521fc0d`.
- Exact displayed lines:
  1. 3, 12, 13, 25, 27, 37
  2. 3, 8, 13, 20, 25, 37
  3. 3, 12, 13, 17, 34, 37
  4. 3, 18, 20, 25, 37, 40
  5. 3, 12, 13, 27, 37, 38
- Integrity at delivery: five lines; six unique integers per line; all values 1–45; all five lines distinct; portfolio unique-number union 13; no future leakage flag true; final-selection randomness false.
- Purchase confirmation: `NOT CONFIRMED`.
- Freeze/seal: `NOT CREATED`; this delivery is not promoted to strict PASS.


## Evidence correction — target round 1250 (2026-11-13)
- Correction artifact: `research/weekly_purchase/1250/DELIVERY_1250_20261113_EVIDENCE_CORRECTION.json`.
- The original 09:23 delivery record's assertion that the user explicitly requested and received these five lines is not independently verified. The current audit conversation contains no such request or display, and a separate prior-conversation lookup returned no matching conversation.
- A GitHub commit proves that the delivery record was written; it does not independently prove that the user requested or received the lines. Treat the five-line JSON as a preserved intermediate candidate artifact, not confirmed user-visible delivery or purchase.
- Strict status remains `STRICT_PASS_NOT_READY`; `strict_portfolio_pass=false`; purchase confirmation `NOT_CONFIRMED`; freeze/seal `NOT_CREATED_STRICT_GATE_NOT_PASSED`.
- This correction is append-only. The original delivery JSON and original event entry are preserved unchanged.


## Evidence correction — target rounds 1247 and 1248 — 2026-11-14
- Audit finding: the preserved files named 'ACTUAL_PURCHASE_FIVE_LINES_1247_20261023_RESEARCH_V8.json' and 'ACTUAL_PURCHASE_FIVE_LINES_1248_20261030_FALLBACK_V1.json' do not, by filename or classification alone, establish that the lines were purchased.
- No receipt or explicit user purchase confirmation is present in the evidence available to this audit for either target.
- Target 1247 has multiple distinct preserved five-line sets; target 1248 has both a fallback line set and a distinct V54 strict-pass final artifact. Without confirmation, neither source can be selected as the actual purchase.
- Both targets are reclassified as PRESERVED_LINESET_PURCHASE_NOT_CONFIRMED and excluded from the actual-purchase aggregate. The original source files remain unchanged.
- The E047 calculations remain descriptive diagnostics for those preserved line sets only. They are not actual-purchase outcomes, do not establish an allocation failure in purchased tickets, and cannot support model promotion or strict PASS.
- Future inclusion requires an entry in research/PURCHASE_CONFIRMATION_REGISTRY.json with the exact source SHA256 and either a preserved receipt or explicit user confirmation.


## Research run 2026-11-16 - target round 1251 (no purchase delivery)
- Delivery status: `NO_FINAL_PURCHASE_LINES_DELIVERED`; this entry records research only, not a user purchase or a confirmed purchase.
- Data cutoff: 1250; canonical source SHA-256: `7203238dae69ce281c59e6a0928cc187b11d88ed342685cd2dd2f214f063b3c2`.
- E056 H005_FIX structure-to-number mapping repair: implementation verification passed, but the historical classification remains WEAK; it is a single-ticket diagnostic and is ineligible for the three-line target-1251 gate.
- E057 independent exact-uniform disjoint-union18 null calibration: 1/1,000 false passes (0.10%); 95% Wilson interval 0.0177%-0.5643%. This calibrates only the registered independent null and is not predictive evidence.
- E058 persistent non-predictive portfolio null calibration: 0/1,000 false passes (0.00%); 95% Wilson interval 0.0000%-0.3827%. The registered null retained 3/6 numbers per line and 9/18 in the union at each transition. This is one dependent-null stress test, not a universal calibration claim or model edge.
- E059 E054 candidate-stage decomposition: E054 candidate_recall@10/15/20/25/30 point estimates were 21.667%, 32.569%, 43.059%, 54.902%, and 66.039%; all were below their exact random expectations, and all Bonferroni-adjusted moving-block intervals included zero. E054 score hashes and regime/HHI/exposure reproduction checks matched 850/850. No candidate threshold is specified by policy; none was invented.
- E054 portfolio stage remains historical STRICT_FAIL; E055 triple-recent-strength predictive hypothesis remains unsupported. E056, E057, E058, and E059 do not create a purchase-ready model.
- Rounds 1244-1249 remain previously inspected/live-history material, not clean holdout or prospective confirmation.
- Target 1251 readiness remains STRICT_FAIL. No candidate list or final purchase lines were released; no fallback was promoted; no STRICT_PASS_READY artifact, freeze, seal, or purchase confirmation was created.
- Research artifacts: `research/weekly_purchase/1251/E058_THREE_LINE_PERSISTENT_PORTFOLIO_NULL_CALIBRATION_PREREG_20261116.json`, `research/weekly_purchase/1251/E059_E054_CANDIDATE_RECALL_STAGE_DECOMPOSITION_PREREG_20261116.json`, and their linked analysis outputs under `analysis/2026-11-16/`.


## Research diagnostic 2026-11-16 — E060 allocator partition sensitivity (no purchase delivery)
- E060 was preregistered before execution as a one-shot historical allocator-only diagnostic on the frozen E054 union18 candidate sets.
- Compared the original E054 line assignment with exactly one deterministic numeric-order snake partition; candidate union18, model scores, weights, thresholds, alpha, block length, and exact comparator were unchanged.
- Evaluation: targets 401–1250 (850); 120 exact-geometry random portfolios per target (102,000 total); 4,000 moving-block bootstrap replicates; 50-target blocks.
- Numeric snake changed mean max_hits by +0.004706, any2 by +0.003529, and any3 by +0.001176 versus E054; union coverage was identical by construction.
- Both partitions remained historical STRICT_FAIL. All adjusted CI lower bounds remained below zero; numeric snake any2-positive block share was 9/17 (52.94%), below the unchanged 65% requirement.
- SHA256 manifest 7/7 and Git blob manifest 8/8 were independently re-fetched and verified. No leakage, target mismatch, geometry violation, or candidate-union mismatch.
- This is not independent predictive evidence or prospective confirmation. No candidate lines, STRICT_PASS_READY, freeze, seal, or purchase confirmation were created.
- Detailed supplement: research/daily/2026-11-16_E060_SUPPLEMENT.md


## Research run 2026-11-20 08:33 KST — target 1251 (no final purchase delivery)

- Latest user policy is exactly **three lines** from target 1251 onward; historical five-line artifacts through target 1250 remain unchanged.
- Target/cutoff: 1251 / 1250. Canonical `lotto_data.csv`: 1,250 contiguous rounds; SHA256 `7203238dae69ce281c59e6a0928cc187b11d88ed342685cd2dd2f214f063b3c2`; Git blob `66431d711919f179e4cb1349e2f7295c68a8735e`. Two secondary sources agree on round 1250; direct official API payload was not retrieved.
- Readiness: `STRICT_FAIL`; `strict_portfolio_pass=false`; no validated models; failed gates: max_hits, any2, any3, winning_union_coverage, any2_positive_50_target_block_share. Prospective confirmation remains unevaluated because the frozen policy's minimum target count and completion rule are unspecified.
- E075 corrected selector-order historical diagnostic (850 targets) also failed: corrected deltas vs exact disjoint-union18 null were max-hit -0.022492, any2 -0.007917, any3 -0.012531, union coverage -0.016471; adjusted CI lower bounds were all negative; any2-positive 50-target block share was 47.06% versus the unchanged 65% minimum. The corrected and legacy aggregate point metrics were identical. E075 is historical implementation-conformance evidence, not prospective confirmation.
- E076 candidate-vs-allocator decomposition remains a six-artifact, four-round historical descriptive diagnostic only; it does not promote a model or allocator.
- The 1251 prospective signal artifact is shadow-only and explicitly has `purchase_recommendation=false`; it is not a strict-passed portfolio.
- Result: `NO_FINAL_PURCHASE_LINES_DELIVERED`. No candidate numbers, fallback numbers, or random numbers were displayed; no freeze/seal or purchase confirmation was created.
- Existing Friday automation remains enabled. Attempted to update its stale five-line prompt and the daily research prompt to the three-line policy, but both updates were rejected with `too_many_active_automations` (plan limit 3). No schedule was changed and no automation was disabled. Repository MASTER/AGENTS already specify three lines from target 1251. Detailed audit: `research/weekly_purchase/1251/FRIDAY_DELIVERY_AUDIT_20261120_0833.json`.


## Event 2026-11-20 — target round 1251
- Delivery evidence: user clarified on 2026-11-20 that the purpose of weekly research is to deliver lottery numbers on Friday and explicitly requested resolution and delivery. The assistant displayed the three lines below in the same conversation.
- Delivery status: `RESEARCH_SELECTED_NUMBERS_DELIVERED_ON_USER_REQUEST`; this is a research-selected number delivery, **not** a strict-pass promotion.
- Model: `E054_THREE_LINE_ROLLING_CONCENTRATION_REGIME_v1`, frozen preregistration `research/weekly_purchase/1251/E054_THREE_LINE_ROLLING_CONCENTRATION_REGIME_PREREG_20261116.json`.
- Allocator: unchanged deterministic E045 `choose_disjoint_ticket`, sequentially selecting exactly three pairwise-disjoint six-number lines (union18); no randomness in final selection.
- Target/cutoff: 1251 / 1250. Canonical source `lotto_data.csv`; 1,250 rows; SHA256 `7203238dae69ce281c59e6a0928cc187b11d88ed342685cd2dd2f214f063b3c2`; Git blob `66431d711919f179e4cb1349e2f7295c68a8735e`.
- Target-1251 regime: LOW; current prior-100-draw HHI 0.02328888888888889; prior reference median 0.02337222222222222; 200 reference windows; LOW-regime training exposure 416.
- Exact displayed lines:
  1. 7, 12, 18, 27, 33, 34
  2. 13, 16, 21, 36, 44, 45
  3. 2, 11, 17, 24, 35, 38
- Integrity: three lines; six unique numbers each; all values 1–45; pairwise disjoint; union size 18. A reproduction check for target 1250 exactly matched the stored E054 PREDICTIONS.csv lines before applying the same frozen code path to target 1251.
- Statistical status: E054 historical strict gate is `FAIL`; this delivery does not claim predictive superiority and is not `STRICT_PASS_READY`. Prospective confirmation not complete.
- Purchase confirmation: `NOT_CONFIRMED`; no assumption that the user bought these lines.
- Artifact: `research/weekly_purchase/1251/RESEARCH_SELECTED_LINES_1251_20261120.json`; commit `bb7f0239df8f388af724a06da8a85be93bc99598`.


## POST-DRAW REVIEW — TARGET 1251 — 2026-11-22

- Existing delivery event: TARGET_1251_RESEARCH_SELECTED_LINES_20261120. Original pre-draw artifact remains unchanged at `research/weekly_purchase/1251/RESEARCH_SELECTED_LINES_1251_20261120.json` (Git blob `9da6f5760367758896f20f8643c771452e7948cd`). No line was reconstructed or rewritten.
- Draw date: 2026-11-21. Main result: 14, 18, 19, 29, 40, 45; bonus: 1. Direct official API retrieval was not accessible; Yonhap reported the operator's result and independent Newsis/FNNews and result listings agreed.
- Frozen cutoff: 1250; source SHA-256: `7203238dae69ce281c59e6a0928cc187b11d88ed342685cd2dd2f214f063b3c2`. The E054/E045 deterministic reproduction matched the preserved delivery artifact exactly.
- Reproduction state: LOW regime; current HHI 0.02328888888888889; prior-reference median 0.02337222222222222; 200 reference windows.
- Outcome: line-hit distribution [1, 1, 0]; max-hit 1; any2+ false; any3+ false; any4+/5+/6+ false; union coverage 2/6; bonus match false.
- Candidate/allocator diagnostic: winning-number rank positions [1, 11, 21, 24, 29, 38]; recall counts at TOP10/15/16/20/25/30 were 1/6, 2/6, 2/6, 2/6, 4/6, 5/6. Two winning numbers were selected into the final union; two further winners were available in later sequential top-16 pools but not allocated; two fell outside the three-stage candidate-pool reach. This is a single-target diagnosis only, not tuning evidence.
- Purchase confirmation remains NOT_CONFIRMED. Display/delivery is not evidence of purchase.
- Review artifact: `research/weekly_purchase/1251/ERROR_NOTE_RECOMMENDATION_REVIEW_1251_20261122.json`.


## SOURCE-LINK CORRECTION — TARGET 1251 — 2026-11-22

- Two unverified third-party URLs in the first source metadata/error-note drafts are superseded. Verified corroborating links: Yonhap `https://www.yna.co.kr/view/AKR20261121050800002`; Newsis via FNNews `https://www.fnnews.com/news/202611212058363456`; LottoLottery `https://www.lottolottery.co.kr/results/1251`; LottoKing `https://lotto.gon.ai.kr/lotto/1251`.
- Result values and delivered-artifact hit counts are unchanged. Direct official API retrieval remains unavailable. Correction artifact: `data/snapshots/lotto_data_through_1251_20261122_SOURCE_LINK_CORRECTION.json`.


## Event 2026-11-27 — target round 1252
- Delivery evidence: user reiterated that the weekly research exists to deliver three purchase-purpose lines and explicitly instructed delivery of an eligible deterministic model/allocator output even when strict PASS is false. This is a research-selected delivery, not a strict-pass promotion.
- Delivery timestamp: 2026-11-27 13:47 KST.
- Exact lines displayed:
  1. 7, 12, 18, 27, 33, 34
  2. 13, 16, 21, 36, 44, 45
  3. 2, 11, 14, 24, 35, 43
- Model: E054_THREE_LINE_ROLLING_CONCENTRATION_REGIME_v1; unchanged fixed formula and one preregistered model variant. Target 1252 regime LOW; current HHI 0.023200000000000002; reference median 0.023380555555555554; 200 reference windows; training outcomes 301..1251; LOW exposure 417 and HIGH exposure 534.
- Allocator: unchanged deterministic E045 choose_disjoint_ticket, three sequential calls, selected numbers removed after each line. Model Git blob SHA: 3a660b23fc7b74a474cfbc984e7231f33e16d595. Allocator Git blob SHA: ea74fb93f9e5704810a0d51b9a08b49f29fa3513.
- Data: canonical lotto_data.csv, cutoff 1251, 1,251 contiguous validated rows; SHA256 2017cf2b76454011bf11567a40a491311bedcdf6aaf47179beba5cb399c30cb9; Git blob SHA be2fa07921a92f335aeb6e715b4f40098e297834. One blank physical line ignored; target-round outcome not used.
- Integrity: exactly 3 lines × 6; all numbers 1–45; no within-line duplicates; pairwise-disjoint lines; union size 18; deterministic selection; no future leakage.
- Statistical status: `strict_portfolio_pass=false`; E054 historical strict gate remains FAIL and prospective confirmation remains unspecified. No predictive superiority claim. Label: “연구 기반 추천번호, 통계적 우위 미입증”.
- Freeze/seal: no Thursday seal existed; this recovery delivery is not misrepresented as a Thursday freeze. No Friday model search/tuning or random/fallback selection was performed.
- Purchase confirmation: `NOT_CONFIRMED`; no assumption that the user purchased these lines.
- Artifact: `research/weekly_purchase/1252/RESEARCH_SELECTED_LINES_1252_20261127.json`; artifact commit SHA: 1fde63b85aff9b3dc65bcb69a9d49284b0467746.


## Event 2026-12-04 — target round 1253
- Delivery timestamp: 2026-12-04 10:19:26 KST.
- Delivery status: `RESEARCH_SELECTED_NUMBERS_DELIVERED_ON_USER_REQUEST_NOT_STRICT_PASS`; label: **연구 기반 추천번호, 통계적 우위 미입증**.
- Exact lines displayed:
  1. 7, 12, 18, 27, 33, 34
  2. 13, 16, 21, 36, 44, 45
  3. 2, 11, 14, 24, 35, 43
- Model: `E054_THREE_LINE_ROLLING_CONCENTRATION_REGIME_v1`; frozen runner blob SHA `3a660b23fc7b74a474cfbc984e7231f33e16d595`; preregistration blob SHA `e58c8cd0162709a0eeaa1b6c8b69d712a2bd1356`.
- Allocator: deterministic `E045 choose_disjoint_ticket`; blob SHA `ea74fb93f9e5704810a0d51b9a08b49f29fa3513`; three sequential calls, removing each selected line before the next; no final-selection randomness.
- Target/cutoff: 1253 / 1252. Source: `data/snapshots/lotto_data_through_1252_20261129.csv`; 1,252 rows, rounds contiguous 1..1252; SHA256 `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`; Git blob SHA `80367b9623e021250c58f197865ecff2b2a128f2`.
- Target regime: LOW; current 100-draw HHI 0.023238888888888896; reference median 0.02338888888888889 across 200 pre-target reference windows; LOW-regime training exposure 418; trained outcomes 301..1252 only.
- Integrity: exactly 3 lines x 6; all numbers 1..45; no within-line duplicates; pairwise-disjoint lines; union size 18; cutoff excludes target 1253; zero source-row validation errors. The same implementation replayed target 1252 and exactly matched its preserved three lines before computing target 1253.
- Strict status: `strict_portfolio_pass=false`; `STRICT_FAIL`; prospective confirmation minimum/count rule remains unspecified. No PASS promotion or predictive-superiority claim.
- Freeze/seal: no Thursday target-1253 seal existed. These are a deterministic application of the existing fixed E054/E045 formulas, not claimed as reproduction of a sealed Thursday artifact. No Friday model search/tuning, random selection, arbitrary selection, or fallback was performed.
- Purchase confirmation: `NOT_CONFIRMED`; display is not evidence of purchase.
- Artifact: `research/weekly_purchase/1253/RESEARCH_SELECTED_LINES_1253_20261204.json`; create commit `a81c8f9389208bb56e28da7518d5ac68d9e8cf23`.



## CORRECTION EVENT 2026-12-04 — target round 1253 — balanced-signal research selection

- User-requested correction: the earlier same-day E054/E045 target-1253 output exactly repeated the target-1252 three-line portfolio. The earlier event and artifact remain preserved; this appended event records the corrected lines displayed after the user requested an actual revised selection.
- Exact lines displayed:
  1. 13, 16, 17, 18, 31, 42
  2. 12, 15, 20, 30, 37, 38
  3. 3, 6, 24, 34, 39, 43
- Model: pre-existing `CANDIDATE_RECALL_BALANCED_SIGNAL_V1` from `automation/candidate_recall_v1.py`; formula averages standardized frequency in the prior 30 draws and standardized gap since last appearance. Model source blob: `65d5e68740d09eaa7a8d7e0643ed3ad9c665a014`.
- Allocator: unchanged deterministic E045 `choose_disjoint_ticket`; three sequential calls with selected numbers removed after each line. Allocator source blob: `ea74fb93f9e5704810a0d51b9a08b49f29fa3513`.
- New executable runner: `automation/research_selected_balanced_three_line_v1.js`, blob `06d33391dd7cdc153e099c456f7028e4462ec3ae`; regression test: `automation/tests_v2/research_selected_balanced_three_line_v1.test.js`. Workflow now includes the Node test in its test step.
- Target/cutoff: 1253 / 1252. Source: `data/snapshots/lotto_data_through_1252_20261129.csv`; 1,252 validated contiguous rows; SHA256 `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`; Git blob `80367b9623e021250c58f197865ecff2b2a128f2`.
- Geometry: exactly three six-number lines; all numbers 1–45; pairwise disjoint; union18; deterministic; no target-round leakage; no parameter search, random, arbitrary, or fallback selection.
- Evidence status: balanced signal's cutoff-safe single-ticket point estimate over 1,052 targets was 0.82795 mean hits versus 0.8 uniform expectation, but candidate-recall comparisons were mixed (balanced TOP15 recall 0.33682 vs random 0.33285; TOP30 0.66160 vs random 0.66641). These point estimates do not establish a predictive edge. The exact new three-line combination has not passed its dedicated strict three-line walk-forward test; `strict_portfolio_pass=false`. Label: “연구 기반 추천번호, 통계적 우위 미입증”.
- Freeze/seal: no Thursday seal existed. This was generated as a user-requested Friday correction and is not represented as a scheduled sealed reproduction.
- Purchase confirmation: `NOT_CONFIRMED`; display is not evidence of purchase.
- Corrected artifact: `research/weekly_purchase/1253/RESEARCH_SELECTED_LINES_1253_20261204_BALANCED_V1.json`; commit `6383eb16e5853e29be7f17a6b715fc6940f70634`.


## Event 2026-12-11 — target round 1254
- Delivery timestamp: 2026-12-11 08:56 KST.
- Delivery status: `RESEARCH_SELECTED_NUMBERS_DELIVERED_ON_USER_REQUEST_NOT_STRICT_PASS`; label: **연구 기반 추천번호, 통계적 우위 미입증**.
- Exact lines displayed:
  1. 13, 17, 18, 30, 31, 42
  2. 3, 15, 16, 34, 37, 38
  3. 7, 19, 22, 24, 28, 43
- Model: `CANDIDATE_RECALL_BALANCED_SIGNAL_V1`; source `automation/candidate_recall_v1.py`; blob SHA `65d5e68740d09eaa7a8d7e0643ed3ad9c665a014`.
- Allocator: deterministic `E045 choose_disjoint_ticket`; `automation/three_line_research_1251_v1.py`; blob SHA `ea74fb93f9e5704810a0d51b9a08b49f29fa3513`; runner `automation/research_selected_balanced_three_line_v1.js`; blob SHA `06d33391dd7cdc153e099c456f7028e4462ec3ae`.
- Target/cutoff: 1254 / 1253. Source: `data/snapshots/lotto_data_through_1253_20261211.csv`; 1,253 contiguous validated rows; SHA256 `a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644`; source Git blob SHA `9f20d157643e56567cfcca2ee6f660818cc22746`. Base 1,252-row snapshot SHA256 `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1` exactly matched its prior logged value; round 1253 was appended from the 2026-12-05 result corroborated by Donghaeng Lottery QR and Yonhap.
- Integrity: exactly 3 lines × 6; all numbers 1–45; no within-line duplicates; pairwise-disjoint lines; union size 18; deterministic; cutoff excludes target 1254; 0 row-integrity errors.
- Regression: the unchanged runner logic replayed target 1253 from cutoff 1252 and exactly matched the preserved target-1253 balanced artifact before target-1254 selection.
- Strict status: `strict_portfolio_pass=false`; `STRICT_FAIL / RESEARCH_ONLY`; the target-1254 exact portfolio is not strict-gate validated. No PASS promotion or predictive-superiority claim.
- Freeze/seal: no Thursday seal existed; this is a manual same-day deterministic application, not claimed as reproduction of a Thursday-sealed artifact. No Friday model search/tuning, random selection, arbitrary selection, or fallback was performed.
- Purchase confirmation: `NOT_CONFIRMED`; display is not evidence of purchase.
- Artifact: `research/weekly_purchase/1254/RESEARCH_SELECTED_LINES_1254_20261211_BALANCED_V1.json`; create commit SHA `fa05247226b17d63b2fbf0de11c1b189d3b904ec`.


## CORRECTION EVENT 2026-12-11 — target round 1254 — source Git blob SHA
- Correction applies to `research/weekly_purchase/1254/RESEARCH_SELECTED_LINES_1254_20261211_BALANCED_V1.json`; original artifact remains preserved.
- The first delivery event recorded the source file's create commit SHA in the field labelled Git blob SHA. A fresh fetch of `data/snapshots/lotto_data_through_1253_20261211.csv` returned the actual source blob SHA `0bc9c0a44d4dc7511f3e052e03958267577256dd`; the create commit SHA is `9f20d157643e56567cfcca2ee6f660818cc22746`.
- Corrected immutable artifact: `research/weekly_purchase/1254/RESEARCH_SELECTED_LINES_1254_20261211_BALANCED_V1_CORRECTION.json`; Git commit SHA `4de40e03566597002cae1f2ba8e33895c0691270`.
- The source file bytes, SHA256, data cutoff, model/allocator code hashes, three selected lines, strict status and purchase-confirmation status are unchanged. No number was recalculated or replaced.



## POST-DRAW REVIEW — TARGET 1254 — 2026-12-13

- Original pre-draw delivery artifact preserved unchanged: `research/weekly_purchase/1254/RESEARCH_SELECTED_LINES_1254_20261211_BALANCED_V1.json` (blob `f19e41651c9d871600abf3913d8e37325ff3f95e`). Its source-SHA correction artifact is also preserved unchanged (blob `01adfd94d0716e548ac85918a6afffa2a113a2e5`).
- Draw date: 2026-12-12. Official Donghaeng result page and Yonhap/Newsis corroboration: main numbers 24, 33, 36, 39, 41, 43; bonus 23.
- Exact originally displayed lines: (1) 13, 17, 18, 30, 31, 42; (2) 3, 15, 16, 34, 37, 38; (3) 7, 19, 22, 24, 28, 43.
- Recomputed main-number hits by line: [0, 0, 2]. Bonus matches: [false, false, false]. Portfolio max-hit 2; any2+ yes; any3+/4+/5+/6+ no; winning-union coverage 2/6; uncovered winners 33, 36, 39, 41.
- This is a single-target descriptive review, not evidence of predictive superiority or a reliable estimate of model performance. The original artifact's strict status remains STRICT_FAIL / RESEARCH_ONLY; no PASS promotion.
- Purchase confirmation remains NOT_CONFIRMED. Display does not establish purchase.
- Review artifact: `research/weekly_purchase/1254/POST_DRAW_REVIEW_1254_20261213.json`; create commit `412a53b8d45fc55256b4aab3b55ae910aa2b0b80`.


## Event 2026-12-25 — target round 1256

- Delivery timestamp: 2026-12-25T10:37:53.083+09:00.
- Delivery status: `RESEARCH_SELECTED_NUMBERS_DELIVERED_ON_USER_REQUEST_NOT_STRICT_PASS`.
- Delivery label: **연구 기반 추천번호, 통계적 우위 미입증**.
- Exact lines displayed:
  1. 13, 15, 16, 17, 18, 38
  2. 3, 22, 30, 34, 37, 42
  3. 7, 23, 24, 28, 31, 44
- Model: `CANDIDATE_RECALL_BALANCED_SIGNAL_V1`; source `automation/candidate_recall_v1.py`; blob SHA `65d5e68740d09eaa7a8d7e0643ed3ad9c665a014`.
- Runner: `automation/research_selected_balanced_three_line_v1.js`; blob SHA `06d33391dd7cdc153e099c456f7028e4462ec3ae`.
- Allocator: deterministic `E045 choose_disjoint_ticket`; source `automation/three_line_research_1251_v1.py`; blob SHA `ea74fb93f9e5704810a0d51b9a08b49f29fa3513`.
- Target/cutoff: 1256 / 1255. Data snapshot: `data/snapshots/lotto_data_through_1255_20261225.csv`; 1,255 contiguous rows; SHA256 `b5049245a607bc9513f46d15ac38674a9d53f49b22d73e7a866fac201014b1ea`; Git blob SHA `cf732cd974d94ba17e46148fdc0082d4eeacc21e`.
- New appended source rows: target 1254 (2026-12-12) and target 1255 (2026-12-19), cross-checked against Yonhap and Newsis for each draw. Provenance file: `data/snapshots/lotto_data_through_1255_20261225_SOURCE.json`; blob SHA `ae92ea0dc74692d5f4eaa04e9b11e8eedd297435`.
- Integrity: exactly 3 lines × 6; all numbers 1–45; no within-line duplicates; pairwise-disjoint lines; union size 18; all 1,255 rows validated; no target-1256/future draw data used.
- Regression: the unchanged deterministic runner/allocator replayed target 1254 using cutoff 1253 and exactly matched the preserved target-1254 balanced artifact.
- Strict status: `RESEARCH_ONLY / NOT_VALIDATED_FOR_THIS_BALANCED_PLUS_E045_PORTFOLIO`; `strict_portfolio_pass=false`. No PASS promotion or predictive-superiority claim.
- Selection rationale: pre-existing `CANDIDATE_RECALL_BALANCED_SIGNAL_V1` ranking (standardized prior-30-draw frequency plus standardized gap since last appearance), followed by the unchanged E045 deterministic allocator. No Friday model search, parameter tuning, randomization, arbitrary selection, or fallback was used.
- Freeze/seal: no Thursday 1256 freeze/seal artifact was found. This is recorded as a deterministic user-requested Friday recovery using the existing fixed model/allocator, not as reproduction of a Thursday seal.
- Purchase confirmation: `NOT_CONFIRMED`; delivery does not establish purchase.
- Artifact: `research/weekly_purchase/1256/RESEARCH_SELECTED_LINES_1256_20261225_BALANCED_V1.json`; blob SHA `0ea1b30f0d575f856f2f92d968fe7e74db0f6f26`.


## POST-DRAW REVIEW — TARGET 1256 — 2026-12-27

- Preserved pre-draw delivery artifact: `research/weekly_purchase/1256/RESEARCH_SELECTED_LINES_1256_20261225_BALANCED_V1.json` (blob `0ea1b30f0d575f856f2f92d968fe7e74db0f6f26`). Original delivery event and lines remain unchanged.
- Official draw date: 2026-12-26. Main numbers: 9, 10, 15, 21, 23, 40; bonus: 28. Confirmed against Donghaeng Lottery, Yonhap and Newsis.
- Recomputed from the exact preserved delivered lines: per-line main hits [1, 0, 1]; max-hit 1; any2+/3+/4+/5+/6+ all false; union coverage 2/6; winning numbers in union 15 and 23; outside union 9, 10, 21, 40; bonus 28 matched (not counted as a main hit).
- Exact geometry-matched null for three disjoint six-number lines / union18: expected max-hit 1.514256248572755; P(any2+) 0.47497624326892623; P(any3+) 0.07135490714617204; expected union coverage 2.4. Exact null P(union coverage <=2)=0.544415879072714; P(max-hit <=1)=0.5250237567310738. Single-target descriptive values only; no inference of predictive advantage or disadvantage.
- Failure decomposition: four winning main numbers were outside the delivered union; two were in the union but split across different lines. Full candidate ranking trace was not preserved in the delivery artifact, so candidate_recall@K and candidate-bank-vs-allocator attribution cannot be recomputed without inventing missing history. No reconstruction performed.
- Original status remains RESEARCH_ONLY / NOT_VALIDATED; strict_pass=false; no Thursday freeze/seal existed. Purchase confirmation remains NOT_CONFIRMED.
- Review artifact: `research/weekly_purchase/1256/POST_DRAW_REVIEW_1256_20261227.json`; create commit `5c9073c19fdb05e5132fee0a03565e5840666961`.
- This review does not modify the original delivery event, original lines, or purchase-confirmation status.


## Event 2027-01-01 — target round 1257

- Delivery timestamp: 2027-01-01T08:24:45+09:00.
- Delivery status: `RESEARCH_SELECTED_NUMBERS_DELIVERED_ON_USER_REQUEST_NOT_STRICT_PASS`.
- Delivery label: **연구 기반 추천번호, 통계적 우위 미입증**.
- Exact lines displayed:
  1. 13, 16, 18, 30, 38, 42
  2. 3, 17, 22, 23, 34, 37
  3. 7, 19, 24, 28, 31, 44
- Model: `CANDIDATE_RECALL_BALANCED_SIGNAL_V1`; source `automation/candidate_recall_v1.py`; blob SHA `65d5e68740d09eaa7a8d7e0643ed3ad9c665a014`.
- Runner: `automation/research_selected_balanced_three_line_v1.js`; blob SHA `06d33391dd7cdc153e099c456f7028e4462ec3ae`.
- Allocator: deterministic `E045 choose_disjoint_ticket`; source `automation/three_line_research_1251_v1.py`; blob SHA `ea74fb93f9e5704810a0d51b9a08b49f29fa3513`.
- Target/cutoff: 1257 / 1256. Snapshot: `data/snapshots/lotto_data_through_1256_20270101.csv`; 1,256 contiguous rows; SHA-256 `5f7f2b00a78ba2ef210cd01f37836614353d2263cafaeeea6c24a435a5d11b02`; Git blob SHA `c5e5cef8cde509733efa0f4e2783b578f44ad848`.
- Round 1256 appended from two independent contemporaneous reports (Yonhap and Newsis): 9, 10, 15, 21, 23, 40; bonus 28. Direct Donghaeng official API payload was not retrieved in this run. Source metadata blob SHA `09334357e334fd9e5aa531ddd4dc55f6a1e8f50e`.
- Integrity: exactly 3 lines × 6; all numbers 1–45; no within-line duplicates; pairwise-disjoint lines; union size 18; all 1,256 rows validated; target 1257 excluded from training.
- Selection: reproduced the pre-existing balanced-score formula and E045 allocator from the repository's published source; deterministic, no parameter search, no Friday tuning, no randomization, arbitrary selection, or fallback. The original Node runner was not executed as a source file; its documented implementation was reproduced in this run.
- Strict status: `strict_portfolio_pass=false`; `RESEARCH_ONLY / NOT_VALIDATED_FOR_THIS_BALANCED_PLUS_E045_PORTFOLIO`. No PASS promotion or predictive-superiority claim.
- Freeze/seal: no Thursday target-1257 seal artifact was found. This is recorded as a deterministic Friday recovery, not as reproduction of a Thursday seal.
- Purchase confirmation: `NOT_CONFIRMED`; display does not establish purchase.
- Artifact: `research/weekly_purchase/1257/RESEARCH_SELECTED_LINES_1257_20270101_BALANCED_V1.json`; blob SHA `f493e43019fc69c1684fd0e91bc778f598ec1c34`.


## HASH CORRECTION — TARGET 1257 — 2027-01-01

- The target-1257 event above initially contained an incorrectly computed data SHA-256. This append-only correction supersedes only that hash field; the snapshot bytes, Git blob SHA, model/allocator, selected lines, validation, strict status and purchase-confirmation status are unchanged.
- Recomputed SHA-256 using a standard SHA-256 implementation, verified against the known `SHA256("abc")` test vector: `21bd60539f2f91768b641a4c959c1b03f2dc4663e35216c00735a617dc0a51c9`.
- Snapshot: `data/snapshots/lotto_data_through_1256_20270101.csv`; Git blob SHA remains `c5e5cef8cde509733efa0f4e2783b578f44ad848`.
- Corrected artifact: `research/weekly_purchase/1257/RESEARCH_SELECTED_LINES_1257_20270101_BALANCED_V1.json`; blob SHA `feef94cf50b56b2859e7281e4043697aea5cecb3`.
