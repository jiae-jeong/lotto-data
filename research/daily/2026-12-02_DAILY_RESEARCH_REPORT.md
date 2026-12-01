# 2026-12-02 DAILY RESEARCH REPORT

## 1. 오늘의 신규 연구
**E089 — 연속 추첨의 정렬 순서통계량 6×6 lag-1 의존성 검정**

기존 E066~E074의 일부 구조 전이 검정이나 E087/E088의 후보·allocator 연구와 달리, 각 회차 본번호 6개를 오름차순 정렬한 6개 순서통계량 벡터 전체를 대상으로, 이전 회차의 각 위치와 다음 회차의 각 위치 사이 36개 선형 상관을 동시에 검사했다.

## 2. 실제 실행 및 수치
- 사전등록: `research/weekly_purchase/1253/E089_LAGGED_ORDER_STATISTIC_DEPENDENCE_PREREG_20261202.json`
- 대상: 1~1252회, 1,252개 추첨 벡터, 1,251개 lag-1 쌍
- 검정통계량: 36개 상관의 최대 절댓값
- 무작위 순열: 9,999회, seed 20261202089, xorshift32 + rejection sampling + Fisher–Yates
- maxT familywise 보정
- 관측 최대 절댓값 상관: **0.053729**
- 가장 큰 셀: 이전 정렬 위치 3 → 다음 정렬 위치 5
- 순열분포 95% 분위수: **0.086405**
- 99% 분위수: **0.101188**
- global maxT p-value: **0.6347**

결론: 5% familywise 기준에서 정렬 순서통계량의 선형 lag-1 의존성을 검출하지 못했다. 이는 완전한 독립성 증명이 아니며 비선형·장기 lag 의존성까지 배제하지 않는다. 예측 우위 증거도 아니다.

## 3. 데이터 및 원천
- target 1253 cutoff 1252
- snapshot 1,252행, 1~1252 연속, 누락·중복·번호/보너스 오류 0
- 물리적 빈 행 2개는 파서에서만 제외
- SHA-256 재계산 일치: `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`
- Git blob SHA: `80367b9623e021250c58f197865ecff2b2a128f2`
- canonical `lotto_data.csv`는 수정하지 않음
- 1252 결과의 공식 사이트 직접 조회는 timeout. 운영사 발표를 인용한 연합뉴스·뉴시스 자료는 상호 일치.
- 출처: <https://www.yna.co.kr/view/AKR20261128051800002> · <https://www.newsis.com/view/NISX20261128_0003887293>

## 4. 전체 누적 유지보수 통계
| 항목 | 결과 |
|---|---:|
| 번호별 장기 출현 최소/최대 | 138 / 188 |
| 장기 평균/표준편차 | 166.93 / 10.40 |
| 현재 gap 평균/중앙값/최대 | 6.84 / 4 / 26 |
| 역대 번호별 최대 gap 범위 | 27~73 |
| 평균 재출현 간격 | 7.487 |
| 회차별 번호 합 평균/표준편차 | 138.314 / 30.623 |
| 관측 pair | 990/990 |
| 관측 triple | 11,826/14,190 |
| 미관측 triple | 2,364 |

최근 10/30/50/100회 번호별 출현 최소~최대는 각각 0~5, 1~10, 3~12, 9~21이며, 각 창의 번호별 평균은 6n/45의 균등 기대와 같다. 이 통계는 기술통계이며 다음 회차 확률을 바꾸지 않는다.

## 5. 과거 전달 및 오답노트
1251·1252회 원본 추천 artifact와 오답노트를 재조회했다. 원본 줄을 재구성하지 않았다. 두 회차의 저장된 사후 기록은 줄별 적중 1/1/0, max-hit 1, any2+ 미발생, union coverage 2/6이다. 1252 전달 이벤트는 DELIVERY_LOG에 있으나 실제 대화 화면 노출은 독립 확인되지 않았다. 두 회차 모두 구매확인 미확정이며 구매확인 등록부는 0건이다. 오늘 추천번호를 공개하지 않았으므로 DELIVERY_LOG와 구매확인 등록부는 수정하지 않았다.

## 6. H1250 및 최신 3줄 정책
H1250-A/B V2 사전등록, 구현 SHA, workflow 사후감사를 확인했다. 5줄 역사연구이며 V2 dispatch와 외부 nested 결과는 확인되지 않았다. 1251회 이후 3줄 정책의 증거로 전용하지 않는다.

E088(2026-12-01)이 최신 전체 3줄 후보/allocator 역사 검증이다. 네 strict CI 하한 모두 0 초과 실패, any2 양의 50-target block 비율 7/18=38.89%, prospective rule 미정이다. strict gate는 변경하지 않았다.

## 7. 운영상 중요 발견
GitHub Actions run 46685301030은 컴파일 및 9개 정책/구매 provenance 테스트를 통과했지만, freshness guard가 canonical `lotto_data.csv`의 1251회만 읽어 1252 필요 조건에서 실패했다. 별도의 검증된 1252 snapshot은 존재한다. 전체 DAILY MASTER, candidate recall, protocol recovery, strict validation은 실행되지 않았다.

이는 데이터 snapshot 부재가 아니라 guard와 downstream의 입력경로 불일치다. 단순히 freshness guard만 완화하면 downstream이 여전히 1251 cutoff로 계산할 수 있으므로 안전하지 않다. 검증된 snapshot을 ephemeral workspace에 overlay하고 canonical을 백업·복원하는 fail-closed 수정과 회귀 테스트가 필요하다. 오늘은 production workflow나 canonical 데이터를 변경하지 않았다.

## 8. 판정 및 다음 단계
- E089: historical diagnostic complete; linear lag-1 dependence not detected.
- E088 strict historical gate: FAIL 유지.
- Prospective confirmation: 정책상 최소 표본/완료 규칙 미정, 임의 생성 금지.
- 1253: NOT_READY; freeze/seal 없음.
- 후보값/TOP30/core-tail/구매 3줄 공개 없음.
- 랜덤 fallback 없음.
- 금요일 재현 가능한 유효 봉인본이 없으면 구매번호를 만들지 않는다.

상세 결과: `analysis/2026-12-02/E089_LAGGED_ORDER_STATISTIC_DEPENDENCE_v1/`
운영 감사: `research/daily/2026-12-02_WORKFLOW_FRESHNESS_FAILURE_AUDIT.json`
