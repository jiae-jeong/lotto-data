# 2026-12-23 — E1255 joint sum/odd-count exact structural-null audit

## NEW STUDY
Question: Is the 1255 draw's joint main-number sum and odd-count cell unusual under the uniform 6/45 sample space, and how often did that exact cell occur in the pre-target historical repository series?

This is a retrospective descriptive audit, not a predictive test. The target cell was observed after the draw; therefore no inferential p-value or model-selection claim is made.

## Preregistration
- Preregistration path: `research/daily/2026-12-23_E1255_JOINT_SUM_ODD_STRUCTURAL_NULL_PREREG.json`
- Preregistration commit: `1f7fbad08031caf8aa58bec2caf425d19a112f51`
- Fixed features: sum of six main numbers; count of odd main numbers; bonus excluded.
- Historical baseline cutoff: 1252. Target 1255 is excluded from baseline.
- Exact null: exhaustive dynamic-programming count over all C(45,6)=8,145,060 combinations.

## Actual execution and data checks
- Source: `lotto_data.csv`, blob `80367b9623e021250c58f197865ecff2b2a128f2`.
- Nonblank data rows: 1,252; rounds 1..1252 contiguous; main numbers and bonus valid; no within-draw duplicate or bonus overlap.
- One trailing blank line in the source response was excluded before parsing.
- This source does not contain rounds 1253..1255; no cutoff-1255 canonical snapshot or SHA-256 is claimed.
- 1255 official result: 4, 14, 16, 23, 31, 45; bonus 27; draw date 2026-12-19. Cross-checked against Yonhap and Newsis reports.

## Numerical results
- Target sum: 133.
- Target odd count: 3.
- Historical (rounds 1..1252) mean sum: 138.313898; population SD: 30.622973.
- Historical mean odd count: 3.066294; population SD: 1.154065.
- Exact number of 6/45 combinations with sum=133 and odd_count=3: 69,142.
- Total combinations: 8,145,060.
- Exact joint-cell probability: 0.0084888264 (0.8489%).
- Exact same joint cell observed in rounds 1..1252: 14 times.

## Interpretation
The target's sum and odd count are close to the historical means. The joint cell is not common in absolute combinatorial terms, but it is not evidence of predictability. Since the cell was selected after observing the target outcome, the 14-count historical comparison is descriptive only and is not a significance test. No candidate rank, model weight, allocator, or purchase policy was changed.

## MAINTENANCE/RECHECK and prior-art inventory
- Re-read protocol, AGENTS, 1250 remediation plan, current state file (2026-12-06), research queue, latest 12/20 and 12/21 reports, policy amendment, and DELIVERY_LOG.
- Existing work already covers adjacent-draw overlap, lagged aggregate draw-feature dependence, several previous-draw membership/context signals, trailing-performance selection, 3-line allocator walk-forward, exact geometry nulls, and historical strict failures. This study is a different descriptive joint-cell audit and does not duplicate or reopen those predictive hypotheses.
- E088 historical three-line any2-positive 50-target block share remains 0.388889; strict failure unchanged.
- E059 candidate_recall@10/15/20/25/30 estimates were all below exact random expectations with adjusted intervals including zero.
- E091 dynamic selection remains exploratory and without validated edge.
- 1255 pre-draw recommendation artifact and post-draw review were not located in the inspected paths; no numbers were reconstructed. No delivery event was added and purchase confirmation was not inferred.

## Decision
No model promotion. No candidate/TOP30/core-tail/purchase lines released. Target 1256 remains NOT_READY under the strict three-line gate. Canonical data cutoff 1255, independent SHA-256, full candidate/allocator nested validation, Bonferroni-adjusted moving-block CIs, 50-target block stability, and prospective confirmation remain unresolved.

## Next test
Prioritize a cutoff-safe, pre-draw artifact-capture and validation run for the next eligible target. Preserve complete candidate ranking and exact three-line incidence before the draw. Do not reconstruct missing historical candidate banks after outcomes.
