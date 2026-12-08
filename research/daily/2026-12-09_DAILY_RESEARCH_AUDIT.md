# Daily Lotto Research Audit — 2026-12-09

## Scope and provenance
This is an append-only audit of the latest available GitHub MASTER run. No new draw had been recorded after round 1253 as of 2026-12-09 08:25 KST; target 1254 therefore uses cutoff 1253. No new official-source fetch or new full statistical run is claimed in this audit.

Protocol read:
- LOTTO_PROJECT_PROTOCOL.md blob: e3087e15499a0247afb7abce82dd0781f8b4231e
- AGENTS.md blob: bedd02c6a6be1df60f6ba61b2de1845c3daf4fd2
- Remediation plan blob: 4017ba64479b6b0b132aae386ae453c583458937

Latest scheduled MASTER run inspected:
- Run 48043954265, daily-lotto-master-v5, completed success.
- Head commit: 566889b1bb1cf8f34fdde11db90431918fcfa097
- All 13 required compute/preservation steps completed; failure-evidence step skipped.
- This is workflow execution success, not protocol-completion or predictive PASS.

## Data cutoff and integrity
- Cutoff: 1253; 1,253 contiguous draws in snapshot.
- Snapshot SHA-256: a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644
- Snapshot Git blob: 0bc9c0a44d4dc7511f3e052e03958267577256dd
- MASTER verification reports zero successor leakage failures.
- Canonical CSV remains 1,252-row historical base; snapshot overlay is ephemeral and canonical restoration step completed.
- No 1254 outcome exists at this cutoff.

## Actual new calculations in the latest MASTER evidence
Candidate-recall stage:
- 1,053 walk-forward targets (201–1253).
- K = 10, 15, 20, 25, 30.
- Six ranking signals; 200 matched-random sets per target; 210,600 matched-random sets total.
- No future leakage asserted by candidate-recall status.
- Balanced signal recall deltas vs matched random: K10 +0.00563; K15 +0.00412; K20 +0.00005; K25 -0.00077; K30 -0.00448.
- Consensus at K15 had +0.00523 recall delta, but K15 4+-capture delta was -0.00122.
- These are descriptive historical deltas; the scorecard does not establish adjusted positive lower confidence bounds or prospective confirmation. No promotion.

Latest recovered successor model validation:
- 1,053 targets for A_v2, C_v2, contrarian_v2 each; 3,159 prediction records.
- Successor leakage failures: 0.
- Exact single-ticket random baseline mean hits: 0.8; P(2+) 0.175308; P(3+) 0.023834.
- The model validation artifact reports 11 models and multiple testing, but several legacy model sources were not recovered. MASTER verification is PARTIAL, not complete.
- Recovered combined equal-rank example: mean hits 0.76448 vs 0.8 exact random; P(2+) 0.15764 vs 0.17531; mean-hit Bonferroni CI [-0.14303, +0.02000], P(2+) CI [-0.06531, +0.01378]. Not a strict pass.
- Contrarian_v2 mean hits 0.79012 vs 0.8; P(2+) 0.17189 vs 0.17531. No evidence here for a general advantage.

## Three-line policy evidence — do not substitute five-ticket research
Historical three-line studies remain failed:
- E087 candidate-margin study: primary recall CI [-0.02215, +0.02959], positive block share 0.61538; no candidate regime edge; no portfolio stage, no prospective confirmation.
- E088 fixed-bank three-line allocator: historical STRICT_FAIL; any2 positive 50-target block share 0.38889; no prospective confirmation.
- E089 lagged-order dependence: global maxT p=0.6347; no detectable linear lag-1 dependence; diagnostic only.
- E090 successor high-hit tail: no Bonferroni-significant high-hit edge; diagnostic only.
- E091 dynamic selector is exploratory post-hoc historical analysis and is not promotion evidence.

The 2026-12-08 MASTER run's portfolio artifact is explicitly RESEARCH_ONLY_FIVE_TICKET_V1. It cannot be repurposed as a 3-line purchase-policy PASS. The latest MASTER verification is PARTIAL: legacy A/C/contrarian sources not recovered; external two-source crosscheck not present in that run's protocol audit; historical error-note closed loop incomplete. The learning-loop gate's PASS means its listed consistency checks passed, not that the purchase policy passed.

## Historical delivery and purchase ledger
- 1253 original delivered/displayed artifacts and error note remain unchanged.
- 1253 displayed portfolios remain one-target descriptive evidence only; no retrospective promotion.
- Purchase confirmation registry is empty; no confirmed purchases. Do not infer purchase from displayed numbers or artifact filenames.
- Historical rounds 1246–1248 contain conflicting preserved line sets and remain excluded from a single canonical actual-purchase aggregate.

## Decision for target 1254
Status: NOT_READY / no freeze or seal.
- Candidate recall has been measured, but no adjusted CI evidence proves the required candidate edge.
- A target-1254 three-line allocator with exact geometry-matched null, matched random, nested rolling evaluation, all four adjusted CI lower bounds, 50-target positive-block share, and prospective confirmation has not been demonstrated as passing.
- Prospective confirmation rule remains unspecified in the authoritative policy artifacts; do not invent a minimum or count already inspected historical targets as untouched.
- No candidate numbers, TOP30, core/tail, or purchase lines generated or disclosed.
- No random fallback.

## Next actions
1. Recover and independently verify missing legacy model sources and the incomplete protocol evidence without modifying historical artifacts.
2. Resolve prospective confirmation only from an authoritative pre-existing policy; otherwise keep NOT_READY.
3. Run target-specific three-line candidate and allocator stages separately with frozen preregistration, exact geometry-matched null, matched random, nested/rolling walk-forward, Bonferroni-adjusted moving-block intervals and the unchanged 0.65 block rule.
4. Keep all source/code/data hashes and immutable run artifacts.
5. If strict gates do not all pass, record STRICT_FAIL or NOT_READY and do not freeze a purchase portfolio.

## Integrity statement
This file records an audit of existing run artifacts and does not claim that a fresh 2026-12-09 DAILY MASTER execution or external draw retrieval occurred. Existing source histories, delivery records, and error notes were not edited.
