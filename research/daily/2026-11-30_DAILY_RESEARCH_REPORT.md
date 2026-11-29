# 2026-11-30 일일 로또 연구 보고서

## 오늘의 신규 연구 — E087 후보 경계 마진 레짐 검증

질문: 기존 consensus 점수의 TOP30/TOP31 경계 마진이 회차별 candidate_recall@K 차이를 사전에 구분하는가?

사전등록은 계산 전에 저장했고, 기존 feature·score·동점 규칙은 변경하지 않았어. 학습 구간 401~600회에서 경계 마진 중앙값을 고정한 뒤, 601~1252회 652개 outer target을 평가했어. 모든 target은 t-1까지의 자료만 사용했어.

### 실제 계산 결과

- 학습 구간 200회, 고정 중앙값 0.00879125
- 평가 구간 652회: high-margin 347회, low-margin 305회
- candidate_recall@30 high-low 차이: 0.406 pp
- Bonferroni 조정 99% CI: -2.215 ~ 2.959 pp
- 50-target 블록: positive 8/13; 마지막 2-target remainder는 high 그룹이 없어 비교값 없음.

| K | 전체 recall | 균등 랜덤 기대 | High | Low | High−Low | 조정 CI |
|---:|---:|---:|---:|---:|---:|---:|
| 10 | 22.06% | 22.22% | 22.81% | 21.20% | 1.61 pp | -1.45 ~ 4.11 pp |
| 15 | 33.69% | 33.33% | 34.39% | 32.90% | 1.49 pp | -2.08 ~ 4.55 pp |
| 20 | 44.61% | 44.44% | 45.20% | 43.93% | 1.26 pp | -1.99 ~ 4.25 pp |
| 25 | 56.03% | 55.56% | 56.44% | 55.57% | 0.86 pp | -2.37 ~ 3.44 pp |
| 30 | 67.10% | 66.67% | 67.29% | 66.89% | 0.41 pp | -2.21 ~ 2.96 pp |

**판정:** 모든 K의 조정 신뢰구간이 0을 포함해, 경계 마진이 후보 회수율이 높은 회차를 구분한다는 근거는 확인되지 않았어. 모델·가중치·allocator 승격 없음.

## 데이터·원본 감사

- MASTER: `LOTTO_PROJECT_PROTOCOL.md`, `AGENTS.md`, 1250 복구계획, H1250-A/B 사전등록, E075 실패 감사, 최신 1252 상태와 E086 원본 진단을 확인.
- 1252 snapshot: 1,252회 연속 데이터, raw SHA-256 `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`, Git blob `80367b9623e021250c58f197865ecff2b2a128f2`; 본번호·보너스·범위·중복·회차 검증 PASS. 빈 물리행 2개는 파서에서 제외했고 원본은 수정하지 않았어.
- 1252 결과는 동행복권 운영사 발표를 인용한 연합뉴스와 뉴시스 보도가 일치. 공식 API 직접 취득은 미완료.
- 과거 1251 원본 추천 artifact와 오답노트는 저장 SHA 기준으로 보존 상태 확인. 1252 사전 추천 artifact는 메타데이터만 확인했고, 기존 E086 오답노트와 전달기록의 독립성 제한을 유지했어.
- 구매확인 registry: 0건. 전달과 구매는 별도.
- H1250-A/B: 다섯 줄 역사 연구로 남아 있고 dispatch 및 외부 nested 결과 미확보. 1251+ 3줄 strict evidence로 전용하지 않음.
- V54/V83/V84/V85/V86 및 E080~E086의 기존 FAIL/진단 상태는 유지. E085 가드는 테스트 10/10이지만 실제 delivery entrypoint 통합은 미완료.

## 구매정책 상태 — target 1253

- cutoff 1252, 정확히 3줄 정책.
- 최신 E045 증거는 cutoff가 1252와 일치하지 않아 stale.
- max-hit/any2/any3/union coverage의 cutoff-matched strict CI, 50-target block gate 및 prospective confirmation은 아직 1253용으로 완료되지 않음.
- prospective 최소 target 수와 completion rule은 정책상 미정. 임의 기준을 만들지 않음.
- Freeze/seal 없음. STRICT FAIL / NOT_READY. 후보·TOP30·core/tail·구매 3줄 미공개, random fallback 없음.

## 유지보수 통계

전체 1~1252회 45개 번호의 출현 평균은 166.93회, 최소/최대 138/188. 현재 gap 평균/중앙값/최대는 6.84/4/26. Pair 990/990, triple 11826/14,190개가 관측됐어. 이는 기술통계이며 다음 추첨 확률을 바꾸지 않아.

## 미해결 / 다음 실험

1. E087 runner와 결과를 별도 구현으로 독립 재현해 코드 실행 경로를 검증.
2. cutoff 1252 기준으로 3줄 allocator의 별도 사전등록·exact geometry null·matched random·nested/rolling 평가를 계속하되 E087 결과로 가중치를 튜닝하지 않음.
3. prospective confirmation의 최소 표본·완료 규칙은 별도 승인된 정책 없이는 미정 유지.

원본 추천·오답·DELIVERY_LOG·구매확인 기록은 수정하지 않았어. 오늘 후보번호나 구매조합을 표시하지 않았으므로 DELIVERY_LOG 새 이벤트도 없어.
