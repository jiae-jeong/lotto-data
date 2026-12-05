# 2026-12-06 Daily Research — E091 and 1253 post-draw update

## New study: trailing-performance dynamic model selection

Question: Can a cutoff-safe selector choose among A_v2, C_v2, and contrarian_v2 using only the preceding 25, 50, or 100 target outcomes and improve on each static component?

Method: for each target t, rank the three models by mean stored hits over the immediately preceding w targets; choose the highest, fixed tie order A_v2, C_v2, contrarian_v2; evaluate only on t. No current-target outcome enters selection. Targets 201..1252; windows produce 1,027 / 1,002 / 952 evaluated targets. The 10,000-replicate paired non-overlapping 50-target block bootstrap resamples complete blocks and retains the final remainder. Family of 9 dynamic-vs-static comparisons, two-sided alpha 0.05/9.

Important classification: this was exploratory historical analysis, not preregistered before calculation. It is not confirmatory or prospective.

| trailing window | n | dynamic mean hits | delta vs uniform 0.8 | 99.444% CI |
|---|---:|---:|---:|---:|
| 25 | 1,027 | 0.7420 | -0.0580 | [-0.1301, +0.0101] |
| 50 | 1,002 | 0.7455 | -0.0545 | [-0.1054, +0.0034] |
| 100 | 952 | 0.7742 | -0.0258 | [-0.0752, +0.0204] |

Positive 50-target block shares for dynamic-minus-static comparisons:
- 25-window: A 25.0%, C 25.0%, contrarian 30.0%.
- 50-window: A 10.0%, C 20.0%, contrarian 35.0%.
- 100-window: A 21.1%, C 26.3%, contrarian 42.1%.

No window produced a positive point advantage over the 0.8 random mean. No dynamic selector outperformed the static components consistently. Do not promote this selector.

## Maintenance: official 1253 result and immutable data snapshot

Official Donghaeng Lottery QR result and Yonhap report agree: draw date 2026-12-05; main numbers 6, 12, 16, 20, 32, 41; bonus 18. The new immutable 1..1253 snapshot is stored separately. Original 1..1252 snapshot and canonical CSV were not modified.

- Previous snapshot blob: 80367b9623e021250c58f197865ecff2b2a128f2
- New snapshot blob: 0bc9c0a44d4dc7511f3e052e03958267577256dd
- New snapshot SHA-256: a11d30805405fd3b37a21b65f45681dcc24e8780ef3c933f2b6a13f54c84c644
- Rows: 1,253; contiguous rounds; no duplicates; all six main numbers distinct and 1..45; bonus excluded from main.

1253 structure: sum 127; odd/even 1/5; low 1..22 count 4; no consecutive pair; range 35; overlap with 1252 main numbers 0.

This is descriptive maintenance only and not predictive evidence.

## Historical delivery / error-note status

1251 and 1252 original pre-draw artifacts and error notes remain preserved; both recorded 1/1/0 line hits, max-hit 1, any2+ false, union 2/6; purchase status NOT_CONFIRMED. 1253 had two prior display events recorded on 2026-12-04, but the exact DELIVERY_LOG lines were not accessible through the paths checked in this run. Therefore no 1253 recommendation hit comparison is claimed and no number set is reconstructed. Purchase confirmation remains distinct from display.

## Purchase policy

Target 1254 starts from cutoff 1253. The strict three-line gate remains unchanged. E091 is single-ticket historical exploratory analysis and cannot qualify a three-line policy. No candidate values or purchase lines emitted; no DELIVERY_LOG event created.

## Next test

Priority: a prospectively frozen evaluation protocol for the next untouched target(s), with the exact prospective minimum and completion rule taken from an existing policy artifact if present; do not invent those requirements. Continue searching for the exact original 1253 display ledger and error-note source before any hit reconciliation.
