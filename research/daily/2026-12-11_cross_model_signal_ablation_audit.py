"""Cross-model sign-consistency audit of frozen A/C/contrarian ablation outputs.
Descriptive synthesis only: no model selection, no CI, no promotion.
"""
from statistics import mean

effects = {
    "long_frequency": [-0.013295346628679927, 0.005698005698005715, 0.0009496676163341933],
    "recent_100": [0.029439696106362767, 0.018043684710351338, 0.013295346628679927],
    "gap": [-0.007597340930674212, 0.002849002849002802, -0.023741690408357163],
    "pair": [-0.012345679012345623, -0.01139601139601143, 0.009496676163342821],
}
for signal, deltas in effects.items():
    print(signal, {
        "models": len(deltas),
        "mean_marginal_delta": mean(deltas),
        "positive_models": sum(x > 0 for x in deltas),
        "negative_models": sum(x < 0 for x in deltas),
        "min": min(deltas),
        "max": max(deltas),
    })
