# 1256회 사후 검증 — 2026-12-27

## 원본 및 공식 결과
- 공식 1256회 당첨번호: 9, 10, 15, 21, 23, 40 / 보너스 28. 동행복권 결과 페이지와 연합뉴스·뉴시스 보도가 일치.
- 추첨 전 보존본: `research/weekly_purchase/1256/RESEARCH_SELECTED_LINES_1256_20261225_BALANCED_V1.json`, blob `0ea1b30f0d575f856f2f92d968fe7e74db0f6f26`.
- 당시 cutoff 1255, 1,255행, SHA-256 `b5049245a607bc9513f46d15ac38674a9d53f49b22d73e7a866fac201014b1ea`.
- 모델/runner/allocator blob: `65d5e68740d09eaa7a8d7e0643ed3ad9c665a014` / `06d33391dd7cdc153e099c456f7028e4462ec3ae` / `ea74fb93f9e5704810a0d51b9a08b49f29fa3513`.
- 당시 상태는 `strict_portfolio_pass=false`, RESEARCH_ONLY이며 목요일 freeze/seal은 없었음. 구매확인 NOT_CONFIRMED.

## 사후 적중 계산
- 줄별 본번호 적중: [1, 0, 1]. 최대 적중 1.
- any2/any3/any4/any5/any6: 모두 false.
- 합집합 coverage: 2/6. 당첨 본번호 중 합집합 포함은 15, 23이며 미포함은 9, 10, 21, 40.
- 보너스 28은 포트폴리오에 포함되어 보너스 일치 1건이나, 본번호 적중 지표에는 포함하지 않음.

## Geometry-matched exact null
세 줄이 pairwise-disjoint이고 union18이므로 해당 geometry의 정확한 균등 6/45 null 사용.
- E[max-hit]=1.5142562486; P(any2+)=0.4749762433; P(any3+)=0.0713549071; E[union coverage]=2.4.
- 관측 coverage 2의 정확한 null 확률 P(X<=2)=0.5444158791.
- 관측 max-hit 1의 정확한 null 확률 P(max-hit<=1)=0.5250237567.
이는 단일 회차의 기술통계이며 우위/열위의 통계적 결론이 아님.

## 실패 분해 및 한계
당첨 본번호 4개는 최종 union 밖, 2개는 union 안이지만 서로 다른 줄에 분산되어 줄별 hit가 [1,0,1]이 됨. 저장된 사전 전달 artifact에는 전체 후보 순위 trace가 없어 candidate_recall@K를 사후 재계산할 수 없음. 따라서 union 밖 4개가 후보 bank에서 누락됐는지, 후보 bank에는 있었으나 allocator가 제외했는지 구분 불가. 임의 복원하지 않음.

## 판정
- strict status는 기존 FAIL/RESEARCH_ONLY 유지. 이 사후 결과로 승격·튜닝하지 않음.
- 후보선정과 allocator 성과는 분리 보존. Prospective confirmation은 여전히 충족되지 않았으며 최소 목표 회차/완료 규칙도 미정.
- 구매 여부 NOT_CONFIRMED. 본 검토에서 번호를 새로 표시하거나 전달하지 않음.
