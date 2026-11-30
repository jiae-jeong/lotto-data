# 2026-12-01 일일 로또 연구 보고서

## NEW STUDY — E088: TOP30 고정 후보은행과 3줄 allocator 분리 검증

E054 rolling-concentration candidate ranker를 고정하고, target별 TOP30 후보은행만 allocator에 전달하는 3줄 연구를 사전등록한 뒤 실제 계산했다. 후보선정과 배치 단계를 분리했다. 5줄 H1250-A/B 결과는 사용하지 않았고, target 1251+의 3줄 정책만 평가했다.

### 데이터·출처·무결성
- Target 1253 cutoff: 1252.
- 사용 snapshot: `data/snapshots/lotto_data_through_1252_20261129.csv`, 1,252행, 1~1252 연속.
- SHA-256: `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`.
- Git blob: `80367b9623e021250c58f197865ecff2b2a128f2`.
- 2개의 빈 물리 행은 보존된 원본에서 파서가 제외했으며, 번호·보너스 유효성 오류, 중복 회차, 누락 회차는 0.
- `lotto_data.csv` canonical 원본은 1251회까지만 있으며 수정하지 않았다. 1252 snapshot은 별도 append-only 자료다.
- 동행복권 공식 API 직접 수집은 접근 불가. 1252회 결과는 동행복권 발표를 인용한 연합뉴스와 뉴시스 자료가 일치하는지 교차 확인했다.

### H1250 복구계획·champion/challenger 감사
- `REMEDIATION_PLAN_2026-11-06.md`, H1250-A/B V2 사전등록, workflow post-registration audit, exact conditional-null audit, V54~V86 실패 진단을 확인했다.
- H1250 V2 cutoff 1249 data prefix SHA `a5996af8b842799d777beae0abeef9767f79726870e4d78d6683dfb0fe4802e7`를 현재 canonical 원본의 1249회 prefix에서 재계산해 일치시켰다.
- H1250 runner SHA는 workflow audit에 보존된 `a7a7d7792c7ba84a1c12699f53d8a3f4009d8a66`; 5개 frozen dependency SHA 모두 현재 파일과 일치했다.
- A는 동일 top30 후보은행 아래 네 allocator, B는 고정 allocator 아래 여섯 ranker를 비교하도록 사전등록됐다. 둘 다 5줄 역사연구다.
- workflow audit는 dispatch 실행을 찾지 못했고, 외부 nested validation 결과도 저장소에서 확인되지 않았다. 따라서 A/B는 미실행·외부검증 미확보로 유지한다. 5줄 결과를 3줄 PASS로 전용하지 않는다.

### E088 실제 계산
- Rolling walk-forward 401~1252, 852 targets. 각 target의 regime, posterior score, TOP30 및 allocator는 t-1까지만 사용.
- 후보: E054 regime posterior `(success+6)/(exposure+45)`, score 내림차순·번호 오름차순.
- Allocator: TOP30 안에서 미사용 상위 16개를 대상으로 수정 E045 objective를 사용해 3×6, pairwise-disjoint union18 구성.
- Same-bank matched random 120개/target, 총 102,240개. Exact geometry-matched null은 disjoint union18 조합론 기준.
- Bootstrap 4,000회, 50-target moving blocks, 마지막 2-target 잔여 블록 포함.
- Nested model selector는 사용하지 않았다. 단일 고정 정책의 rolling walk-forward이며 adaptive selection은 없다.

### Candidate stage
| K | Recall | Exact uniform | 차이 | Bonferroni 99% CI |
|---:|---:|---:|---:|---:|
| 10 | 21.655% | 22.222% | -0.567%p | [-1.995, +0.606]%p |
| 15 | 32.570% | 33.333% | -0.763%p | [-2.387, +0.489]%p |
| 20 | 43.036% | 44.444% | -1.408%p | [-3.110, +0.078]%p |
| 25 | 54.910% | 55.556% | -0.646%p | [-2.484, +0.782]%p |
| 30 | 66.060% | 66.667% | -0.606%p | [-2.406, +0.919]%p |

TOP30 은행 평균 포착은 3.9636/6으로 균등기대 4.0보다 낮다. 은행 내 당첨번호 중 최종 union18에 남지 않은 평균은 1.6033개다. 이 분해는 후보선정과 allocator 병목을 구분하기 위한 기술통계이며, 번호별 공개나 사후 튜닝 근거가 아니다.

### Portfolio stage — exact geometry-matched null
| 지표 | 모델 평균 | 정확한 null | 차이 | 조정 CI |
|---|---:|---:|---:|---:|
| max-hit | 1.489437 | 1.514256 | -0.024820 | [-0.078810, +0.037387] |
| any2+ | 47.066% | 47.498% | -0.432%p | [-4.540, +4.498]%p |
| any3+ | 6.103% | 7.135% | -1.032%p | [-2.675, +0.728]%p |
| union coverage | 2.360329 | 2.400000 | -0.039671 | [-0.145305, +0.058920] |

추가 꼬리 지표:
- any4+: 0/852 (0%); exact null 0.4180%.
- any5+: 0/852 (0%); exact null 0.00866%.
- any6: 0/852 (0%); exact null 0.0000368%.
- 모든 target에서 세 줄 pairwise overlap은 0/0/0, union size 18.

### Conditional matched-random 비교
모델 minus 동일 TOP30 은행 내 무작위 allocator 평균:
- max-hit: -0.014231; 조정 CI [-0.055898, +0.039114].
- any2+: +0.003169; 조정 CI [-0.030272, +0.046117].
- any3+: -0.007013; 조정 CI [-0.022467, +0.011297].
- union coverage: -0.014564; 조정 CI [-0.082727, +0.072173].

any2 점추정만 소폭 양수지만 CI가 0을 포함한다. 조건부 random보다 우수하다고 볼 수 없다.

### Block stability 및 strict 판정
- 비중첩 블록 18개: 17개×50 target + 마지막 2 target.
- any2 양의 블록: 7/18 = 38.89%, 기준 65% 미달.
- max-hit/any2/any3/union coverage의 조정 CI 하한은 모두 0 이하.
- Historical strict gate: FAIL.
- Prospective confirmation의 최소 표본 수와 완료 규칙은 MASTER에 미정. 임의로 만들지 않는다.
- 따라서 STRICT_PASS_READY, 모델 승격, freeze/seal은 생성하지 않았다.

### 독립 재검증·실행 한계
- Per-target ledger 852행, target 순서, candidate recall, portfolio 평균, matched-random 평균, 18개 블록, exact null을 별도 재계산했다.
- 13개 bootstrap CI(후보 5, portfolio 4, matched random 4)가 저장값과 모두 일치했다.
- SHA256 manifest 6/6 일치, geometry 및 candidate-bank 위반 0.
- 계산은 사용 가능한 V8 실행환경에서 수행했다. 저장된 Node runner는 SHA 고정·소스 검토했으나 native Node/GitHub Actions job으로 실행하지는 않았다. 독립 검증은 전체 모델의 두 번째 재실행이 아니라 per-target ledger와 inference의 독립 재계산이다.

## 실제 전달기록·오답노트 대조
- 1251회와 1252회 원본 전달 artifact 및 DELIVERY_LOG 이벤트가 존재하며, 저장된 번호를 재구성하거나 수정하지 않았다.
- 두 회차 모두 줄별 적중 1/1/0, max-hit 1, any2+ 미발생, union coverage 2/6으로 기록되어 있다.
- 1252회는 전달 이벤트가 있으나 대화 화면 노출 여부는 별도 독립 입증되지 않았고, 구매확인 등록부는 빈 배열(0건)이다.
- DELIVERY_LOG 및 구매확인 등록부는 이번 실행에서 변경하지 않았다. 추천 숫자를 사용자에게 표시하지 않았으므로 신규 전달 이벤트도 만들지 않았다.

## NEW FINDING
고정 E054 후보은행의 TOP30 recall은 균등기대보다 낮았고, 3줄 allocator는 exact union18 null과 같은 은행 내 matched random 모두에서 유의한 개선을 보이지 않았다. any2 positive block share도 38.89%로 strict 기준에 미달했다. 후보선정과 allocator 모두 현재 구매정책을 통과시킬 근거가 없다.

## NEXT TEST
E088의 역사 결과로 점수·임계값·allocator를 튜닝하지 않는다. 1253회는 NOT_READY 유지. Prospective confirmation 규칙이 MASTER에 정의되기 전에는 freeze/seal 또는 구매번호를 생성하지 않는다. 다음 연구는 별도 사전등록된 독립 가설이나 운영 검증으로 진행한다.
