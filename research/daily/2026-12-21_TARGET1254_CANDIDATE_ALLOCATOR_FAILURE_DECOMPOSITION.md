# Daily research — 2026-12-21
## E045 target-1254 candidate-to-portfolio failure decomposition and exact three-line null audit

### Evidence class
MAINTENANCE/RECHECK + NEW FAILURE DECOMPOSITION. Retrospective, single-target, descriptive only. Not confirmatory, not prospective, not eligible for model promotion or target-1256 readiness.

### Prior-art read before execution
Read current `LOTTO_PROJECT_PROTOCOL.md`, `AGENTS.md`, `research/weekly_purchase/1250/REMEDIATION_PLAN_2026-11-06.md`, H1250 A/B preregistration V2, latest available state `lotto_project_state_2026-12-06.md`, queue `automation/research_queue_v2.json`, E088 addendum, E1256 adjacent-draw preregistration/results, 12/19 data audit, and the original plus correction target-1254 selected-line artifacts and 1254 post-draw review.

The 12/20 adjacent-draw overlap test is already complete and was not repeated. E088 already failed the historical three-line allocator strict gate (any2-positive 50-target block share 0.3888889); no historical retuning or threshold changes were attempted.

### Frozen source artifacts
- Target-1254 original selection artifact: `research/weekly_purchase/1254/RESEARCH_SELECTED_LINES_1254_20261211_BALANCED_V1.json`
- Original artifact blob: `f19e41651c9d871600abf3913d8e37325ff3f95e`
- Corrected provenance artifact blob: `01adfd94d0716e548ac85918a6afffa2a113a2e5`
- Post-draw review blob: `b4e11a85a1556cdb579c876063589cc246c7f719`
- Candidate model: `CANDIDATE_RECALL_BALANCED_SIGNAL_V1`, source blob `65d5e68740d09eaa7a8d7e0643ed3ad9c665a014`
- Allocator: `E045 choose_disjoint_ticket`, source blob `ea74fb93f9e5704810a0d51b9a08b49f29fa3513`
- Data cutoff 1253; recorded source SHA-256 `a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644`. This run did not independently recompute that source SHA.

### New research question
For the preserved target-1254 three-line portfolio, were the observed uncovered winning numbers lost at candidate selection or at the allocator stage, to the extent the original candidate artifact allows this distinction?

### Actual candidate-stage evidence
The original artifact exposes a ranked top-20 list, not the complete top-30 bank. Intersecting that stored top-20 with the recorded winning set yields 2 of 6 winning numbers (recall@20 = 0.3333333). Both of those top-20 winners were present in the final three-line portfolio. The remaining four winning numbers were outside the stored top-20.

Important limit: the complete top-30 membership/ranking is not present in the retrieved artifact. Therefore candidate_recall@30 and the exact candidate-bank miss count cannot be determined from this evidence. The four numbers outside top-20 could include members of ranks 21..30. Do not label all four as outside the top-30 bank.

### Portfolio-stage result
The recorded three-line portfolio is pairwise disjoint, union size 18. Observed line hits were [0,0,2], max-hit 2, any2=true, any3=false, union coverage 2/6. The two known top-20 winning candidates were both retained in the portfolio, so this record shows no observed loss among those two top-20 hits at the allocator stage. It does not establish allocator superiority.

### Exact geometry-matched null — exhaustive enumeration
Enumerated every one of the C(45,6) = 8,145,060 equally likely six-number draws against the exact recorded three-line incidence geometry (three disjoint lines, union18). This is exhaustive, not Monte Carlo.

- Exact null expected max-hit: 1.5142562485727544
- Exact null P(any2+): 0.4749762432689262
- Exact null P(any3+): 0.07135490714617204
- Exact null expected winning-union coverage: 2.4
- Observed max-hit: 2
- Observed any2+: yes
- Observed any3+: no
- Observed union coverage: 2

The exact null reproduces the protocol's disjoint-union18 reference values. A single target's outcome cannot estimate a predictive edge; no CI, block stability, nested walk-forward, multiplicity-adjusted portfolio claim, or prospective confirmation is produced here.

### New finding and interpretation
The available artifact supports a partial bottleneck decomposition: two winners were demonstrably in the top-20 and both reached the portfolio; the other four were not in the top-20. The decisive unresolved boundary is ranks 21..30 because the complete top-30 artifact was not available in the retrieved record. This is insufficient to attribute all misses to candidate selection or to claim that the allocator is sound.

### Maintenance and provenance limits
- 1255 official draw result is present in the 12/20 preregistered working-copy record, but no target-1255 original selected-lines artifact or post-draw review was found at the two queried paths. No 1255 delivered lines were reconstructed.
- Canonical repository CSV remains through 1252 in the fetched `lotto_data.csv`; the 1254/1255 append used in the prior exploratory study was working-copy-only. No canonical data update or new SHA-256 was created in this run.
- No DELIVERY_LOG file was found at the queried root path; no delivery event was appended because no new purchase lines were displayed.
- Purchase confirmation remains separate; no purchase is inferred.
- No candidate values, TOP30, core/tail or purchase lines are emitted.

### Decision
No model promotion. No change to candidate or allocator. Target 1256 remains NOT_READY under the unchanged strict three-line gate. Preserve all historical artifacts unchanged.

### Next test
Recover the complete, pre-draw target-1254 candidate-bank artifact only if it exists in the repository; do not reconstruct it from the winning result. Otherwise, use the next independently preregistered target-safe run to log the full candidate ranking and line incidence before the draw, then evaluate candidate_recall@K separately from allocator outcomes.
