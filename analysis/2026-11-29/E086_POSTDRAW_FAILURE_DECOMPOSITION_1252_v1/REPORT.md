# E086 — 1252회 사후 실패 분해 및 사전저장 모델 재현

- 실행일: 2026-11-29
- 증거 유형: 추첨 전에 저장된 1252회 모델 산출물의 사후 진단. 신규 prospective confirmation이나 strict PASS가 아님.
- 최신 main 시작점: `09c67ac963acf797368981d0e1cffe5d6552e001`

## 1. 오늘의 신규 연구 질문

1252회 사전저장 3줄 산출물의 실패가 후보선정 단계와 3줄 allocator 단계 중 어디에서 발생했는지, 원본 추천조합을 복원하지 않고 원본 artifact 및 동결된 E054/E045 코드로 분리한다.

## 2. 실제 실행과 재현

- 기존 `lotto_data.csv`: 1~1251회, 1,251개 데이터 행.
- 원본 SHA-256 재계산: `2017cf2b76454011bf11567a40a491311bedcdf6aaf47179beba5cb399c30cb9` — 저장된 기준값과 일치.
- 1252회 결과: 2026-11-28, 본번호 6개 및 보너스 1개를 Yonhap·Newsis의 동행복권 운영사 발표 인용 기사 두 곳에서 교차 확인.
- 동행복권 공식 API/결과 페이지 직접 수집은 실패했으므로 새 snapshot은 공식 API 직접 취득 자료가 아니라 secondary-cross-checked 자료로 분류.
- 기존 canonical `lotto_data.csv`는 수정하지 않았다. 원본 바이트 그대로 뒤에 1252회 한 행을 추가한 별도 snapshot을 생성했다.
- 새 snapshot SHA-256: `404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1`, 데이터 행 1,252개, 1~1252 연속, 본번호 중복·범위 및 보너스 검증 오류 0.
- E054 모델 코드 SHA `3a660b23fc7b74a474cfbc984e7231f33e16d595`, E045 allocator 코드 SHA `ea74fb93f9e5704810a0d51b9a08b49f29fa3513`를 확인했다.
- cutoff 1251로 E054 HHI/LOW regime/사후확률 순위를 재계산하고 E045의 세 번 순차 top-16 pool allocator를 재현했다. HHI, reference median, regime exposure가 저장 artifact metadata와 일치했고, 세 줄 산출물도 원본 artifact와 정확히 일치했다.
- 순위 배열은 원본 artifact에 별도 저장되어 있지 않아 동결된 공식과 코드로 결정론적으로 재계산했다. 과거 추천 줄 자체는 복원하지 않았고 저장된 원본 artifact를 그대로 사용했다.

## 3. 후보선정 단계

| K | 당첨번호 후보 유지 | recall | 균등 랜덤 기대 개수 |
|---:|---:|---:|---:|
| 10 | 1/6 | 16.67% | 1.333 |
| 15 | 2/6 | 33.33% | 2.000 |
| 20 | 2/6 | 33.33% | 2.667 |
| 25 | 3/6 | 50.00% | 3.333 |
| 30 | 4/6 | 66.67% | 4.000 |

TOP30은 균등 랜덤의 기대 개수와 같았다. 단일 회차에서 후보선정 우위는 관찰되지 않았다.

순차 3단계의 각 top-16 pool을 합쳐 보면 당첨번호 4/6이 적어도 한 단계 pool에 도달했다. 그중 2개는 최종 세 줄에 들어갔고, 2개는 pool에 도달했지만 선택되지 않았다. 나머지 2개는 어느 단계 pool에도 도달하지 못했다.

따라서 이번 한 회차에서는 후보 단계 누락 2개와 allocator 단계 미선택 2개가 각각 관찰됐다. 반복되는 실패 원인으로 일반화하거나 같은 회차에 맞춰 튜닝하지 않는다.

## 4. 3줄 포트폴리오와 exact geometry-matched null

저장된 원본 artifact는 정확히 3줄·줄당 6개·pairwise-disjoint union18 구조다.

| 지표 | 1252 관측 | exact null 기대 |
|---|---:|---:|
| 줄별 적중 | 1 / 1 / 0 | — |
| max-hit | 1 | 1.5143 |
| any2+ | 미발생 | 47.4976% |
| any3+ | 미발생 | 7.1355% |
| any4+ | 미발생 | 0.4180% |
| any5+ | 미발생 | 0.00866% |
| any6 | 미발생 | 0.0000368% |
| 합집합 포착 | 2/6 | 2.4개 |

Exact null은 `C(45,6)=8,145,060`개의 당첨 6개 집합을 모두 열거했다. 관측 합집합 포착 2개 이하의 exact null 확률은 54.4416%다. 1251·1252 두 회차가 연속으로 any2+에 실패할 확률도 동일 geometry의 독립 추첨 가정에서 약 27.565%다.

이는 단일 회차 결과를 과장하지 않기 위한 기준일 뿐, 모델의 열위·우위를 입증하는 검정은 아니다. 단일 target이므로 CI, 50-target block stability, nested walk-forward를 새로 산출하지 않았다.

## 5. 실제 전달기록·오답노트 대조

- 1251회 저장 artifact SHA `9da6f5760367758896f20f8643c771452e7948cd`: 줄별 적중 1/1/0, max-hit 1, any2+ 미발생, union 2/6. 구매 미확인.
- 1252회 저장 artifact SHA `33d6313347d8652b3ef5d0e0bcb6a558de745570`: 줄별 적중 1/1/0, max-hit 1, any2+ 미발생, union 2/6.
- 1252회 DELIVERY_LOG에는 전달 이벤트가 있고 artifact 생성 commit `1fde63b85aff9b3dc65bcb69a9d49284b0467746`가 해당 파일을 추가한 것을 확인했다. 다만 실제 대화 화면에서의 노출은 독립적으로 확인되지 않아 ledger 주장과 실제 화면 증거를 구분한다.
- 구매확인 등록부는 여전히 0건이다. 표시·저장·전달 기록은 구매 증빙이 아니다.
- 원본 추천 파일, 오답노트, DELIVERY_LOG, 구매확인 등록부는 수정하지 않았다.

## 6. 기존 실패와 strict gate 상태

- V54/V83/V84/V85/V86은 모두 strict FAIL. V54의 마지막 48-target any2 delta는 -0.105309.
- H1250-A/B 사전등록 및 구현 SHA는 보존되어 있으나 workflow dispatch와 외부 nested 결과가 없다. 이는 5줄 역사 연구라 1252의 3줄 정책에 전용할 수 없다.
- 최신 1252 gate는 `NOT_READY`: E045 cutoff 불일치 1건, max-hit/any2/any3/union CI·block share·prospective confirmation 6개 미평가.
- prospective minimum target count와 completion rule은 여전히 미정이다.
- E085 guard 테스트 10/10은 통과했지만 실제 delivery entrypoint 통합은 완료되지 않았다.

## 7. 판정 및 다음 작업

- 후보 recall과 allocator 결과를 분리해 원인 수치를 남겼다.
- 모델/allocator 승격 없음, threshold 변경 없음, random fallback 없음.
- strict PASS·freeze/seal 없음. 후보·TOP30·core/tail·구매 3줄은 공개하지 않았다.
- 다음 target 1253의 cutoff는 1252이며, 다음 연구에서는 새 snapshot SHA를 사용한다. 1252 결과를 가중치나 gate 조정에 소급하지 않는다.
- 다음 연구 1~3개: (1) cutoff 1252 source-integrity 및 E045 evidence 갱신 독립성 감사, (2) 사전등록된 새 target에서 후보 recall과 allocator를 분리한 3줄 검증, (3) E085 visibility guard의 delivery-entrypoint 통합 여부 감사.
