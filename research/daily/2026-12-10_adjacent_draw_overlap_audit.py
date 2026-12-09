#!/usr/bin/env python3
"""Exploratory adjacent-draw overlap audit; input is the immutable 1253 snapshot."""
import csv, json, sys
from scipy.stats import chi2, norm

with open(sys.argv[1], newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(line for line in f if line.strip()))
assert len(rows) == 1253
assert [int(r["round"]) for r in rows] == list(range(1, 1254))
draws = [set(int(r[f"no{i}"]) for i in range(1, 7)) for r in rows]
overlap = [len(draws[i] & draws[i-1]) for i in range(1, len(draws))]
obs = [sum(min(x, 3) == k for x in overlap) for k in range(4)]
def comb(n, k):
    if k < 0 or k > n: return 0
    z = 1
    for i in range(1, k+1): z *= (n-k+i)/i
    return z
p = [comb(6,k)*comb(39,6-k)/comb(45,6) for k in range(7)]
expected = [sum(p[k] for k in range(7) if min(k,3)==j)*len(overlap) for j in range(4)]
chi = sum((o-e)**2/e for o,e in zip(obs, expected))
mean = sum(overlap)/len(overlap)
se = ((6*6/45*39/45*39/44)/len(overlap))**0.5
print(json.dumps({
    "draws": len(draws), "transitions": len(overlap),
    "observed_bins_0_1_2_3plus": obs,
    "expected_bins_under_hypergeometric": expected,
    "mean_overlap": mean, "null_mean": 0.8,
    "mean_delta": mean-0.8, "z_descriptive": (mean-0.8)/se,
    "grouped_chi_square": chi, "df": 3,
    "grouped_chi_square_p": float(chi2.sf(chi,3)),
    "two_sided_mean_z_p": float(2*norm.sf(abs((mean-0.8)/se))),
}, indent=2))
