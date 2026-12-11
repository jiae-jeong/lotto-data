// Reproducible R1254 regime-sum persistence test.
// Run with Node.js: node 2026-12-12_R1254_REGIME_SUM_PERSISTENCE.js <snapshot.csv>
const fs = require("fs");
const text = fs.readFileSync(process.argv[2], "utf8").trim();
const lines = text.split(/\r?\n/);
const rows = lines.slice(1).filter(Boolean).map(line => line.split(","));
const rounds = rows.map(r => Number(r[0]));
const sums = rows.map(r => r.slice(2, 8).reduce((a, x) => a + Number(x), 0));
if (rows.length !== 1253 || rounds.some((r, i) => r !== i + 1)) throw new Error("round integrity failure");
const targets = [];
for (let t = 201; t <= 1253; t++) {
  const y = sums[t - 1], prior = sums.slice(0, t - 1);
  const trailing50 = prior.slice(-50).reduce((a, b) => a + b, 0) / 50;
  const expanding = prior.reduce((a, b) => a + b, 0) / prior.length;
  targets.push({
    sq_fixed_minus_trailing: (y - 138) ** 2 - (y - trailing50) ** 2,
    abs_fixed_minus_trailing: Math.abs(y - 138) - Math.abs(y - trailing50),
    sq_expanding_minus_trailing: (y - expanding) ** 2 - (y - trailing50) ** 2,
    abs_expanding_minus_trailing: Math.abs(y - expanding) - Math.abs(y - trailing50)
  });
}
let seed = 12541212;
function random() { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 4294967296; }
function bootstrap(key) {
  const values = targets.map(x => x[key]), n = values.length, B = 20000, L = 50, out = [];
  for (let b = 0; b < B; b++) {
    let sum = 0, count = 0;
    while (count < n) {
      const start = Math.floor(random() * n);
      for (let j = 0; j < L && count < n; j++, count++) sum += values[(start + j) % n];
    }
    out.push(sum / n);
  }
  out.sort((a, b) => a - b);
  return { lower95: out[Math.floor(.025 * B)], upper95: out[Math.floor(.975 * B)], bootstrap_share_positive: out.filter(x => x > 0).length / B };
}
const mean = key => targets.reduce((s, x) => s + x[key], 0) / targets.length;
console.log(JSON.stringify({
  n: targets.length,
  primary_fixed138: { mse_improvement: mean("sq_fixed_minus_trailing"), mae_improvement: mean("abs_fixed_minus_trailing"), ci95: bootstrap("sq_fixed_minus_trailing") },
  secondary_expanding: { mse_improvement: mean("sq_expanding_minus_trailing"), mae_improvement: mean("abs_expanding_minus_trailing"), ci95: bootstrap("sq_expanding_minus_trailing") },
  seed: 12541212, replicates: 20000, block_length: 50
}, null, 2));
