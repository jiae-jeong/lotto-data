# 2026-11-29 일일 로또 연구 보고서

## 오늘의 신규 연구: E086 — 1252회 사전저장 모델 사후 실패 분해

오늘은 1252회 추첨 전에 저장된 E054/E045 3줄 산출물을 동결 코드와 cutoff 1251 데이터로 재현하고, 당첨번호 6개가 후보 단계와 순차 allocator 단계에서 각각 어떻게 처리됐는지 실제 계산했다. 이는 사후 진단이며 strict PASS나 prospective confirmation이 아니다.

### 실제 실행 결과

- 최신 main 시작점: `09c67ac963acf797368981d0e1cffe5d6552e001`.
- 원본 `lotto_data.csv` 1,251행, SHA-256 `2017cf2b76454011bf11567a40a491311bedcdf6aaf47179beba5cb399c30cb9` 재검증 일치.
- 1252회 결과는 2026-11-28 Yonhap·Newsis의 동행복권 운영사 발표 인용 보도 두 곳에서 교차 확인. 공식 API 직접 수집은 실패.
- 기존 canonical 파일은 수정하지 않고 원본 바이트에 1252회 한 행만 추가한 별도 snapshot을 생성했다. 1,252행 연속, 번호/보너스 유효성 검사 오류 0, snapshot SHA-256 `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`.
- E054 모델 SHA `3a660b23fc7b74a474cfbc984e7231f33e16d595`, E045 allocator SHA `ea74fb93f9e5704810a0d51b9a08b49f29fa3513`로 재현. LOW regime, current HHI 0.0232000, reference median 0.0233806, 200개 reference window, LOW/HIGH exposure 417/534가 저장 metadata와 일치했고 세 줄 artifact도 정확히 재현됐다.

### 후보선정 성과

| K | candidate recall | 균등 랜덤 기대 개수 |
|---:|---:|---:|
| 10 | 1/6 (16.67%) | 1.333 |
| 15 | 2/6 (33.33%) | 2.000 |
| 20 | 2/6 (33.33%) | 2.667 |
| 25 | 3/6 (50.00%) | 3.333 |
| 30 | 4/6 (66.67%) | 4.000 |

TOP30 회수는 랜덤 기대와 같았다. 순차 top-16 pool 세 단계 중 적어도 하나에 도달한 당첨번호는 4/6, 최종 포트폴리오에 들어간 것은 2/6, pool에는 있었지만 배치되지 않은 것은 2개, 어느 pool에도 도달하지 못한 것은 2개였다. 단일 회차 진단이므로 모델이나 allocator를 조정하지 않는다.

### 3줄 포트폴리오

| 지표 | 관측 | exact union18 null |
|---|---:|---:|
| 줄별 적중 | 1 / 1 / 0 | — |
| max-hit | 1 | 1.5143 |
| any2+ | 미발생 | 47.4976% |
| any3+ | 미발생 | 7.1355% |
| any4+ | 미발생 | 0.4180% |
| any5+ | 미발생 | 0.00866% |
| any6 | 미발생 | 0.0000368% |
| union coverage | 2/6 | 2.4개 |

Exact null은 8,145,060개 당첨 6개 집합을 전수 열거했다. union coverage가 2개 이하일 확률은 54.4416%. 1251·1252 두 회차 연속 any2+ 미발생 확률도 같은 geometry의 독립 추첨 가정에서 약 27.565%다. 한 회차만으로 CI·block stability·유의성 주장을 하지 않는다.

### 실제 전달기록 및 오답노트

- 1251회 artifact: 줄별 1/1/0, max-hit 1, any2+ 미발생, union 2/6. 구매 미확인.
- 1252회 artifact: 줄별 1/1/0, max-hit 1, any2+ 미발생, union 2/6.
- 1252회 DELIVERY_LOG 이벤트 및 artifact 생성 commit은 확인했지만 실제 대화 화면 노출은 독립적으로 확인하지 못했다. 구매확인 등록부는 0건.
- 원본 추천 artifact, 오답노트, DELIVERY_LOG, 구매확인 등록부는 수정하지 않았다. 이번 실행에서 추천 숫자를 사용자에게 표시하지 않았으므로 새 DELIVERY_LOG 이벤트도 추가하지 않았다.

### 기존 실패·미해결 상태

- V54/V83/V84/V85/V86은 모두 strict FAIL. V54 마지막 48-target any2 delta -0.105309.
- H1250-A/B preregistration·구현 SHA는 확인했으나 workflow dispatch 및 외부 nested 결과는 없다. 5줄 역사 연구이므로 3줄 정책에 전용하지 않는다.
- E043/E049 별도 5줄 prospective branch는 1247~1251 pre-draw freeze가 빠진 INCOMPLETE_GAP 상태다.
- 1252 gate는 NOT_READY / STRICT FAIL: E045 cutoff mismatch 1개 실패, max-hit/any2/any3/union CI·block share·prospective confirmation 6개 미평가.
- prospective minimum target count와 completion rule은 여전히 미정.
- E085 guard 테스트는 10/10 통과했으나 실제 delivery entrypoint 통합은 아직 아니다.

### 결론

후보 단계와 allocator 단계가 각각 2개씩의 당첨번호를 놓친 단일 회차 분해를 새로 남겼다. TOP30 recall은 랜덤 기대와 같고, 포트폴리오 결과도 단일 관측만으로 우열을 주장할 수 없다. strict gate·가중치·allocator·prospective 기준 변경 및 모델 승격은 없다. 후보번호, TOP30, core/tail, 구매 3줄은 공개하지 않았다.

### 다음 연구 1~3개

1. cutoff 1252 snapshot의 무결성과 E045 evidence 갱신 독립성 감사.
2. 사전등록된 새 target에서 candidate recall과 3줄 allocator를 분리 검증.
3. E085 visibility guard의 실제 delivery entrypoint 통합 및 workflow-level regression 확인.
