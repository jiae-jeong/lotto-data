# Lotto Project State — 2026-12-06

- Latest official draw: round 1253, date 2026-12-05; target 1254 cutoff is 1253.
- Official result cross-checked with Donghaeng Lottery QR and Yonhap/Newsis.
- New immutable snapshot: `data/snapshots/lotto_data_through_1253_20261205.csv`; 1,253 contiguous rows; blob `0bc9c0a44d4dc7511f3e052e03958267577256dd`; SHA-256 `a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644`. Original 1252 snapshot and canonical CSV unchanged.
- Target-1253 displayed artifacts reconciled from original DELIVERY_LOG and artifact files: E054/E045 line hits 1/1/0, max-hit 1, any2 false, union 2/6; balanced correction 1/2/1, max-hit 2, any2 true, union 4/6. Both no any3; neither reached a prize tier. One-target descriptive only.
- Both target-1253 portfolios are disjoint union18; exact uniform null: expected max-hit 1.514256248573, any2 0.474976243269, any3 0.071354907146, expected union coverage 2.4.
- Purchase confirmation remains NOT_CONFIRMED; no new DELIVERY_LOG event; no purchase inferred.
- E091 trailing-performance dynamic selector is exploratory post-hoc historical diagnostic only; all windows had mean hits below 0.8 uniform expectation and no stable selector advantage. No promotion.
- Current three-line strict gate remains NOT_READY/FAIL; prospective completion rule unspecified; no freeze/seal; no target-1254 candidates or purchase lines generated.
- Next: use 1253 cutoff snapshot for 1254 data validation; preserve prospective freeze before next draw; resolve exact prospective confirmation rule only from an authoritative existing policy, never invent one.
