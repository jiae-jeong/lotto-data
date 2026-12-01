# Lotto Project State — 2026-12-02 (append-only snapshot)

## Data and provenance
- Target 1253 cutoff 1252.
- Verified snapshot: `data/snapshots/lotto_data_through_1252_20261129.csv`, 1,252 rows, SHA-256 `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`, Git blob `80367b9623e021250c58f197865ecff2b2a128f2`.
- SHA-256 was recomputed in the available runtime and matched source metadata. Two blank physical lines are ignored by parser only.
- Canonical `lotto_data.csv` remains cutoff 1251 and is unchanged.
- Direct official 1252 result page/API retrieval was unavailable; operator-attributed Yonhap and Newsis reports agree.

## Latest three-line evidence
- E088 remains the latest full candidate/allocator evaluation for target 1253 cutoff 1252.
- E088 historical strict gate FAIL; any2 positive 50-target block share 7/18 = 38.89%.
- Prospective minimum target count and completion rule remain unspecified in MASTER; do not invent.
- No candidate values, TOP30, core/tail, or purchase lines emitted; no freeze/seal.

## E089 new study
- Preregistered 2026-12-02: lag-1 dependence of all 36 cross-correlations among sorted order-statistic positions.
- 1,252 draw vectors; 9,999 row permutations; seed 20261202089; maxT global p=0.6347.
- Observed max absolute correlation 0.053729; permutation q95 0.086405 and q99 0.101188.
- No detectable linear lag-1 dependence; this is not proof of full independence and not predictive evidence.
- Runtime: available V8 isolate; native Node runner not executed.
- Results and SHA manifest stored under `analysis/2026-12-02/E089_LAGGED_ORDER_STATISTIC_DEPENDENCE_v1/`.

## H1250 remediation and historical recommendation records
- H1250-A/B V2 preregistration and workflow post-registration audit re-read. No V2 dispatch found; external nested results absent.
- H1250 remains historical five-line evidence only.
- 1251 and 1252 original three-line artifacts and error notes preserved; no reconstruction.
- Both error notes record 1/1/0 line hits, max-hit 1, any2+ false, union coverage 2/6.
- Purchase confirmation registry remains empty (0 confirmed). 1252 delivery event exists; actual chat display not independently verified.

## Daily workflow incident
- GitHub Actions run 46685301030 failed at draw-time freshness guard after 9/9 unit tests passed.
- Guard reads only canonical `lotto_data.csv` (latest 1251), while validated snapshot through 1252 exists. Full MASTER, candidate recall, protocol recovery and strict validation were skipped.
- Audit: `research/daily/2026-12-02_WORKFLOW_FRESHNESS_FAILURE_AUDIT.json`.
- Safe fix requires verified ephemeral snapshot overlay with canonical backup/restore and regression tests; no production workflow or canonical data change was made in this run.

## Next
- Resolve runtime snapshot-input mismatch without mutating canonical history.
- Keep E088 strict FAIL and prospective rule unspecified until policy explicitly defines it.
- Thursday 1253 readiness must remain NOT_READY unless all gates and a separately specified prospective confirmation rule are satisfied.
- Friday must reproduce only a valid Thursday seal; no Friday exploration or random fallback.
