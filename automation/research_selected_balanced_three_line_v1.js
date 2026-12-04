#!/usr/bin/env node
'use strict';

// Research-only selector: the existing balanced candidate signal (candidate_recall_v1.py)
// followed by the unchanged deterministic E045 three-line disjoint allocator.
// This is NOT a strict-gate-qualified purchase model.

const fs = require('node:fs');
const crypto = require('node:crypto');

const MODEL_PATH = 'automation/candidate_recall_v1.py';
const MODEL_BLOB_SHA = '65d5e68740d09eaa7a8d7e0643ed3ad9c665a014';
const ALLOCATOR_PATH = 'automation/three_line_research_1251_v1.py';
const ALLOCATOR_BLOB_SHA = 'ea74fb93f9e5704810a0d51b9a08b49f29fa3513';

function parseDraws(csvText) {
  const text = String(csvText).replace(/^\uFEFF/, '').trim();
  const lines = text.split(/\r?\n/);
  const expected = ['round', 'date', 'no1', 'no2', 'no3', 'no4', 'no5', 'no6', 'bonus'];
  const header = lines.shift().split(',');
  if (header.join(',') !== expected.join(',')) throw new Error('Unexpected lotto CSV header');
  const draws = lines.filter(line => line.trim()).map((line, index) => {
    const fields = line.split(',');
    if (fields.length !== 9) throw new Error(`Malformed CSV row ${index + 2}`);
    const round = Number(fields[0]);
    const nums = fields.slice(2, 8).map(Number);
    const bonus = Number(fields[8]);
    if (!Number.isInteger(round) || round !== index + 1) throw new Error(`Non-contiguous round at row ${index + 2}`);
    if (nums.length !== 6 || nums.some(n => !Number.isInteger(n) || n < 1 || n > 45) || new Set(nums).size !== 6) {
      throw new Error(`Invalid main numbers at round ${round}`);
    }
    if (!Number.isInteger(bonus) || bonus < 1 || bonus > 45 || nums.includes(bonus)) {
      throw new Error(`Invalid bonus number at round ${round}`);
    }
    return { round, date: fields[1], nums, bonus };
  });
  return draws;
}

function zScores(values) {
  const xs = values.slice(1);
  const mean = xs.reduce((sum, value) => sum + value, 0) / 45;
  const variance = xs.reduce((sum, value) => sum + (value - mean) ** 2, 0) / 45;
  const sd = Math.sqrt(variance) || 1;
  return values.map((value, number) => number === 0 ? 0 : (value - mean) / sd);
}

function balancedScores(draws) {
  if (!Array.isArray(draws) || draws.length < 30) throw new Error('Balanced signal requires at least 30 prior draws');
  const f30 = Array(46).fill(0);
  for (const draw of draws.slice(-30)) for (const number of draw.nums) f30[number] += 1;
  const gaps = Array(46).fill(0);
  for (let number = 1; number <= 45; number += 1) {
    for (let i = draws.length - 1; i >= 0; i -= 1) {
      if (draws[i].nums.includes(number)) break;
      gaps[number] += 1;
    }
  }
  const recentZ = zScores(f30);
  const gapZ = zScores(gaps);
  return Array.from({ length: 46 }, (_, number) => number === 0 ? 0 : (recentZ[number] + gapZ[number]) / 2);
}

function tieIsBetter(candidate, incumbent) {
  for (let i = 0; i < candidate.length; i += 1) {
    if (candidate[i] !== incumbent[i]) return candidate[i] > incumbent[i];
  }
  return false;
}

function chooseDisjointTicket(scores, used) {
  const pool = Array.from({ length: 45 }, (_, i) => i + 1)
    .filter(number => !used.has(number))
    .sort((a, b) => (scores[b] - scores[a]) || (a - b))
    .slice(0, 16);
  if (pool.length < 6) throw new Error('Fewer than six candidates remain');

  let best = null;
  for (let a = 0; a < pool.length - 5; a += 1)
    for (let b = a + 1; b < pool.length - 4; b += 1)
      for (let c = b + 1; c < pool.length - 3; c += 1)
        for (let d = c + 1; d < pool.length - 2; d += 1)
          for (let e = d + 1; e < pool.length - 1; e += 1)
            for (let f = e + 1; f < pool.length; f += 1) {
              const ticket = [pool[a], pool[b], pool[c], pool[d], pool[e], pool[f]];
              const odd = ticket.filter(n => n % 2 === 1).length;
              const low = ticket.filter(n => n <= 22).length;
              const bands = new Set(ticket.map(n => Math.floor((n - 1) / 10))).size;
              const consecutive = ticket.slice(1).reduce((sum, n, i) => sum + (n - ticket[i] === 1 ? 1 : 0), 0);
              let value = ticket.reduce((sum, n) => sum + scores[n], 0);
              value -= 0.022 * Math.abs(odd - 3);
              value -= 0.020 * Math.abs(low - 3);
              value -= 0.010 * Math.max(0, consecutive - 2);
              value += 0.004 * bands;
              const tie = ticket.map(n => -n);
              if (!best || value > best.value || (value === best.value && tieIsBetter(tie, best.tie))) {
                best = { value, tie, ticket };
              }
            }
  return best.ticket.slice().sort((a, b) => a - b);
}

function selectThreeLines(draws, targetRound) {
  if (!Number.isInteger(targetRound) || targetRound !== draws.length + 1) {
    throw new Error('Target must be exactly one round after the final training draw');
  }
  const scores = balancedScores(draws);
  const ranked = Array.from({ length: 45 }, (_, i) => i + 1)
    .sort((a, b) => (scores[b] - scores[a]) || (a - b));
  const ranks = Object.fromEntries(ranked.map((number, index) => [number, index + 1]));
  const used = new Set();
  const lines = [];
  for (let lineIndex = 0; lineIndex < 3; lineIndex += 1) {
    const line = chooseDisjointTicket(scores, used);
    if (line.length !== 6 || new Set(line).size !== 6 || line.some(n => n < 1 || n > 45)) {
      throw new Error('Allocator produced an invalid line');
    }
    lines.push(line);
    line.forEach(number => used.add(number));
  }
  if (used.size !== 18) throw new Error('Allocator failed pairwise-disjoint union18 geometry');
  return { lines, ranks, top20: ranked.slice(0, 20) };
}

function buildArtifact({ csvText, targetRound, sourcePath, sourceGitBlobSha, recordedAtKst }) {
  const draws = parseDraws(csvText);
  if (draws.length !== targetRound - 1) throw new Error('Data cutoff does not equal target_round - 1');
  const { lines, ranks, top20 } = selectThreeLines(draws, targetRound);
  const raw = Buffer.from(String(csvText), 'utf8');
  const dataSha256 = crypto.createHash('sha256').update(raw).digest('hex');
  return {
    record_id: `TARGET_${targetRound}_RESEARCH_SELECTED_BALANCED_LINES_V1`,
    recorded_at_kst: recordedAtKst || new Date().toISOString(),
    append_only: true,
    target_round: targetRound,
    data_cutoff: draws.length,
    source_data_path: sourcePath,
    data_rows: draws.length,
    data_sha256: dataSha256,
    source_data_git_blob_sha: sourceGitBlobSha,
    model: 'CANDIDATE_RECALL_BALANCED_SIGNAL_V1',
    model_source_path: MODEL_PATH,
    model_source_git_blob_sha: MODEL_BLOB_SHA,
    candidate_formula: 'balanced[n] = (zscore(count(n in prior 30 draws)) + zscore(gap_since_latest_appearance(n)))/2; population standard deviation; exact ties by number ascending.',
    allocator: 'E045 choose_disjoint_ticket',
    allocator_source_path: ALLOCATOR_PATH,
    allocator_source_git_blob_sha: ALLOCATOR_BLOB_SHA,
    allocator_formula: 'Three sequential calls; role_score=global_score=balanced score; top 16 available candidates; frozen E045 structure adjustment; remove selected numbers after each line.',
    parameter_search: false,
    final_selection_randomness: false,
    final_lines: lines,
    line_count: 3,
    numbers_per_line: 6,
    union_size: 18,
    pairwise_disjoint: true,
    selected_candidate_ranks: lines.map(line => line.map(number => ({ number, rank: ranks[number] }))),
    top20_balanced_candidates: top20,
    no_future_leakage: true,
    strict_portfolio_pass: false,
    strict_gate_status: 'NOT_VALIDATED_FOR_THIS_BALANCED_PLUS_E045_PORTFOLIO; target-1253 three-line strict PASS is not established.',
    delivery_status: 'RESEARCH_SELECTED_NUMBERS_DELIVERED_ON_USER_REQUEST_NOT_STRICT_PASS',
    delivery_label: '연구 기반 추천번호, 통계적 우위 미입증',
    selection_rationale: 'Used the pre-existing cutoff-safe balanced candidate signal from candidate_recall_v1.py and the unchanged deterministic E045 allocator. This is a research-only candidate/allocator application; the exact three-line combination has not passed the dedicated strict portfolio test. No tuning, randomization, arbitrary selection, or fallback was used.',
    freeze_seal_status: 'NO_THURSDAY_SEAL; generated as a user-requested Friday correction, not represented as a Thursday-sealed artifact.',
    validation: {
      source_rows: draws.length,
      rounds_contiguous: `1..${draws.length}`,
      row_integrity_errors: 0,
      six_distinct_main_numbers_each: true,
      main_numbers_in_1_to_45: true,
      bonus_valid_and_distinct: true,
      cutoff_exclusive_of_target: true,
      training_cutoff_rule: 'training_through_round = target_round - 1',
      line_geometry: 'three pairwise-disjoint six-number lines; union18'
    },
    purchase_confirmation: 'NOT_CONFIRMED'
  };
}

function main() {
  const [targetText, dataPath, outputPath, sourceGitBlobSha, recordedAtKst] = process.argv.slice(2);
  const targetRound = Number(targetText);
  if (!Number.isInteger(targetRound) || !dataPath || !outputPath || !sourceGitBlobSha) {
    throw new Error('Usage: node script.js <target_round> <data_csv> <output_json> <source_git_blob_sha> [recorded_at_kst]');
  }
  const raw = fs.readFileSync(dataPath);
  const artifact = buildArtifact({
    csvText: raw.toString('utf8'),
    targetRound,
    sourcePath: dataPath,
    sourceGitBlobSha,
    recordedAtKst
  });
  fs.mkdirSync(require('node:path').dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(artifact, null, 2) + '\n', 'utf8');
  process.stdout.write(JSON.stringify({
    target_round: artifact.target_round,
    data_cutoff: artifact.data_cutoff,
    final_lines: artifact.final_lines,
    union_size: artifact.union_size,
    strict_portfolio_pass: artifact.strict_portfolio_pass,
    delivery_label: artifact.delivery_label
  }) + '\n');
}

if (require.main === module) {
  try { main(); }
  catch (error) { process.stderr.write(String(error.stack || error) + '\n'); process.exitCode = 1; }
}

module.exports = { parseDraws, balancedScores, selectThreeLines, buildArtifact };
