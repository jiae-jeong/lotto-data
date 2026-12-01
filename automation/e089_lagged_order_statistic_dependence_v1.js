#!/usr/bin/env node
"use strict";

/*
 * E089: Lag-1 dependence audit of sorted order statistics.
 * Historical diagnostic only. No candidate ranking, allocator, or purchase output.
 * Input CSV schema: round,date,no1..no6,bonus.
 */

const fs = require("node:fs");

function parseCsv(raw) {
  const lines = raw.replace(/^\uFEFF/, "").split(/\r?\n/).filter((x) => x.trim() !== "");
  const header = lines.shift().split(",");
  const ix = Object.fromEntries(header.map((x, i) => [x.trim(), i]));
  const required = ["round", "date", "no1", "no2", "no3", "no4", "no5", "no6", "bonus"];
  for (const key of required) if (!(key in ix)) throw new Error("MISSING_COLUMN:" + key);
  const rows = lines.map((line) => {
    const c = line.split(",");
    const nums = [1,2,3,4,5,6].map((i) => Number(c[ix["no" + i]]));
    const bonus = Number(c[ix.bonus]);
    const round = Number(c[ix.round]);
    if (!Number.isInteger(round) || nums.some((n) => !Number.isInteger(n) || n < 1 || n > 45)
      || new Set(nums).size !== 6 || !Number.isInteger(bonus) || bonus < 1 || bonus > 45
      || nums.includes(bonus)) throw new Error("INVALID_ROW:" + round);
    nums.sort((a,b) => a-b);
    return { round, nums };
  });
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].round !== i + 1) throw new Error("ROUND_SEQUENCE:" + (i + 1));
  }
  return rows;
}

function xorshift32(seed) {
  let x = seed >>> 0;
  return function next() {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return x >>> 0;
  };
}

function boundedInt(nextUint32, maxExclusive) {
  const range = 0x100000000;
  const limit = Math.floor(range / maxExclusive) * maxExclusive;
  let r;
  do { r = nextUint32(); } while (r >= limit);
  return r % maxExclusive;
}

function shuffleInPlace(a, nextUint32) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = boundedInt(nextUint32, i + 1);
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

function lagCorrelationMatrix(vectors, order) {
  const nRows = vectors.length;
  const nPairs = nRows - 1;
  const sums = new Float64Array(6);
  const sums2 = new Float64Array(6);
  for (const row of vectors) for (let i=0;i<6;i++) {
    sums[i] += row[i];
    sums2[i] += row[i] * row[i];
  }
  const first = vectors[order[0]];
  const last = vectors[order[nRows - 1]];
  const cross = new Float64Array(36);
  for (let t=0;t<nPairs;t++) {
    const a = vectors[order[t]];
    const b = vectors[order[t+1]];
    for (let i=0;i<6;i++) {
      const base = i*6;
      const av = a[i];
      for (let j=0;j<6;j++) cross[base+j] += av*b[j];
    }
  }
  const out = new Float64Array(36);
  for (let i=0;i<6;i++) {
    const sx = sums[i] - last[i];
    const sx2 = sums2[i] - last[i]*last[i];
    const vx = sx2 - sx*sx/nPairs;
    for (let j=0;j<6;j++) {
      const sy = sums[j] - first[j];
      const sy2 = sums2[j] - first[j]*first[j];
      const vy = sy2 - sy*sy/nPairs;
      const cov = cross[i*6+j] - sx*sy/nPairs;
      out[i*6+j] = cov / Math.sqrt(vx*vy);
    }
  }
  return out;
}

function maxAbs(a) {
  let m = 0;
  for (const x of a) if (Math.abs(x) > m) m = Math.abs(x);
  return m;
}

function blockMaxAbs(vectors, blockSize=50) {
  const out = [];
  for (let start=0; start<vectors.length; start+=blockSize) {
    const end = Math.min(vectors.length, start+blockSize);
    const length = end-start;
    if (length < 3) {
      out.push({start_round:start+1,end_round:end,target_count:length,status:"TOO_SHORT"});
      continue;
    }
    const local = vectors.slice(start,end);
    const order = Array.from({length},(_,i)=>i);
    const m = maxAbs(lagCorrelationMatrix(local,order));
    out.push({start_round:start+1,end_round:end,target_count:length,status:"DESCRIPTIVE",max_abs_lag1_cross_rank_correlation:m});
  }
  return out;
}

function run(rows, permutations=9999, seed=20261202089) {
  if (rows.length !== 1252 || rows[0].round !== 1 || rows[rows.length-1].round !== 1252) {
    throw new Error("UNEXPECTED_SOURCE_RANGE");
  }
  const vectors = rows.map(r => r.nums);
  const observedOrder = Array.from({length:vectors.length},(_,i)=>i);
  const observed = lagCorrelationMatrix(vectors,observedOrder);
  const observedMax = maxAbs(observed);
  const next = xorshift32(seed);
  const order = Array.from({length:vectors.length},(_,i)=>i);
  let globalExceed = 0;
  const adjustedExceed = new Uint32Array(36);
  const nullMax = new Float64Array(permutations);
  for (let b=0;b<permutations;b++) {
    for (let i=0;i<order.length;i++) order[i]=i;
    shuffleInPlace(order,next);
    const mat = lagCorrelationMatrix(vectors,order);
    const m = maxAbs(mat);
    nullMax[b]=m;
    if (m >= observedMax) globalExceed++;
    for (let k=0;k<36;k++) if (m >= Math.abs(observed[k])) adjustedExceed[k]++;
  }
  const sorted = Array.from(nullMax).sort((a,b)=>a-b);
  const globalP = (globalExceed+1)/(permutations+1);
  const adjustedP = Array.from(adjustedExceed,(x)=> (x+1)/(permutations+1));
  const matrix = [];
  for (let i=0;i<6;i++) matrix.push(Array.from(observed.slice(i*6,(i+1)*6)));
  const adjustedMatrix = [];
  for (let i=0;i<6;i++) adjustedMatrix.push(adjustedP.slice(i*6,(i+1)*6));
  const maxPairIndex = observed.findIndex(x=>Math.abs(x)===observedMax);
  return {
    study_id:"E089_LAGGED_ORDER_STATISTIC_DEPENDENCE_v1",
    evidence_class:"HISTORICAL_EXCHANGEABILITY_DIAGNOSTIC_NOT_PREDICTIVE_NOT_PROSPECTIVE",
    data:{rows:rows.length,round_min:1,round_max:1252,cutoff:1252},
    method:{
      statistic:"maximum absolute Pearson correlation over all 36 lag-1 cross-correlations between six sorted order-statistic positions at draw t and draw t+1",
      null:"uniform random permutation of complete six-number draw vectors; no circular wrap; preserves all within-draw values and marginal distributions",
      permutations,seed,prng:"xorshift32 + rejection-sampled bounded integers + Fisher-Yates",
      familywise_adjustment:"maxT permutation distribution across all 36 correlations",
      target_count:rows.length-1
    },
    observed:{
      max_abs_correlation:observedMax,
      max_pair:{previous_sorted_position:Math.floor(maxPairIndex/6)+1,next_sorted_position:maxPairIndex%6+1,correlation:observed[maxPairIndex]},
      lag1_correlation_matrix:matrix,
      maxT_adjusted_p_matrix:adjustedMatrix,
      global_maxT_p:globalP
    },
    null_distribution:{
      max_abs_correlation_q95:sorted[Math.floor(0.95*(permutations-1))],
      max_abs_correlation_q99:sorted[Math.floor(0.99*(permutations-1))],
      exceedances:globalExceed,
      monte_carlo_p_resolution:1/(permutations+1)
    },
    descriptive_50_target_blocks:blockMaxAbs(vectors,50),
    interpretation:"A non-significant result does not prove full independence; it only fails to detect linear lag-1 dependence in the predeclared 36 order-statistic cross-correlations.",
    no_candidate_numbers_output:true,
    no_top30_output:true,
    no_core_tail_output:true,
    no_purchase_lines_generated:true,
    no_random_fallback:true
  };
}

if (require.main === module) {
  const input = process.argv[2] || "data/snapshots/lotto_data_through_1252_20261129.csv";
  const permutations = Number(process.argv[3] || 9999);
  const seed = Number(process.argv[4] || 20261202089);
  const rows = parseCsv(fs.readFileSync(input,"utf8"));
  process.stdout.write(JSON.stringify(run(rows,permutations,seed),null,2)+"\n");
}

module.exports = { parseCsv, run };
