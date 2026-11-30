# E088 — TOP30 고정 후보은행 / 3줄 allocator 분리 검증

- 사전등록 blob: b63f026f62eb1ab73371c7ee7155272863377e5d; 사전실행 보정 blob: 75375e9ec79b33e5a5c03593e1c5d6907c0bc6d2
- 데이터 cutoff 1252, 대상 401–1252 (852 targets), SHA-256 404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1
- 후보 모델 E054 3a660b23fc7b74a474cfbc984e7231f33e16d595; 수정 allocator E075 c4c8a97f2aa0ca2f98f84f79e07f54278bd1e3e6; 실행 runner 3a714ff784165185a7a1b82fa468a1719ed6e8f0
- rolling walk-forward only; 각 target 입력은 t-1까지만. 이미 관측된 역사구간이므로 clean holdout/prospective 아님.

## Candidate stage

- candidate_recall@10: 21.655%; exact uniform 22.222%; delta -0.567 pp; adjusted CI [-1.995, 0.606] pp
- candidate_recall@15: 32.570%; exact uniform 33.333%; delta -0.763 pp; adjusted CI [-2.387, 0.489] pp
- candidate_recall@20: 43.036%; exact uniform 44.444%; delta -1.408 pp; adjusted CI [-3.110, 0.078] pp
- candidate_recall@25: 54.910%; exact uniform 55.556%; delta -0.646 pp; adjusted CI [-2.484, 0.782] pp
- candidate_recall@30: 66.060%; exact uniform 66.667%; delta -0.606 pp; adjusted CI [-2.406, 0.919] pp

Mean TOP30 bank hits: 3.9636 / 6. Mean winners in TOP30 not retained by the 18-number allocator union: 1.6033.

## Portfolio stage — exact geometry-matched null

| Metric | Model mean | Exact null | Delta | Adjusted CI |
|---|---:|---:|---:|---:|
| max_hits | 1.489437 | 1.514256 | -0.024820 | [-0.078810, 0.037387] |
| any2 | 0.470657 | 0.474976 | -0.004319 | [-0.045399, 0.044977] |
| any3 | 0.061033 | 0.071355 | -0.010322 | [-0.026754, 0.007284] |
| winning_union_coverage | 2.360329 | 2.400000 | -0.039671 | [-0.145305, 0.058920] |

Any2-positive non-overlapping blocks: 7/18 = 38.89%; block lengths: 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 2.

## Conditional matched random

- max_hits: model minus same-TOP30 random mean -0.014231; block CI [-0.055898, 0.039114]
- any2: model minus same-TOP30 random mean 0.003169; block CI [-0.030272, 0.046117]
- any3: model minus same-TOP30 random mean -0.007013; block CI [-0.022467, 0.011297]
- winning_union_coverage: model minus same-TOP30 random mean -0.014564; block CI [-0.082727, 0.072173]

## Decision

Historical strict gate: FAIL. Prospective confirmation remains unspecified in MASTER; no strict-pass-ready, promotion, freeze/seal or purchase lines. No candidate values or numbers are emitted. No delivery event or purchase confirmation was created.
