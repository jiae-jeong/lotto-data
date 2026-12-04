'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseDraws, selectThreeLines, buildArtifact } = require('../research_selected_balanced_three_line_v1.js');

function fixture(roundCount = 36) {
  const rows = ['round,date,no1,no2,no3,no4,no5,no6,bonus'];
  for (let round = 1; round <= roundCount; round += 1) {
    const nums = Array.from({ length: 6 }, (_, j) => ((round * 3 + j * 7) % 45) + 1).sort((a, b) => a - b);
    let bonus = ((round * 3 + 6 * 7) % 45) + 1;
    while (nums.includes(bonus)) bonus = (bonus % 45) + 1;
    rows.push([round, '2026.01.01', ...nums, bonus].join(','));
  }
  return rows.join('\n') + '\n';
}

test('balanced selector deterministically produces three disjoint six-number lines', () => {
  const draws = parseDraws(fixture());
  const first = selectThreeLines(draws, 37);
  const second = selectThreeLines(draws, 37);
  assert.deepEqual(first, second);
  assert.equal(first.lines.length, 3);
  assert.ok(first.lines.every(line => line.length === 6 && new Set(line).size === 6));
  assert.equal(new Set(first.lines.flat()).size, 18);
});

test('target must be exactly one round after the training cutoff', () => {
  const draws = parseDraws(fixture());
  assert.throws(() => selectThreeLines(draws, 38), /exactly one round/);
});

test('source parser rejects duplicate mains and malformed rows', () => {
  const bad = fixture().replace('1,2026.01.01,10,17,24,31,38,45,1', '1,2026.01.01,10,10,24,31,38,45,1');
  assert.throws(() => parseDraws(bad), /Invalid main numbers/);
  assert.throws(() => parseDraws('round,date,no1,no2,no3,no4,no5,no6,bonus\n1,2026.01.01,1,2,3\n'), /Malformed CSV/);
});

test('artifact stays explicitly research-only and never claims strict PASS', () => {
  const csvText = fixture();
  const artifact = buildArtifact({
    csvText,
    targetRound: 37,
    sourcePath: 'fixture.csv',
    sourceGitBlobSha: 'fixture-blob',
    recordedAtKst: '2026-12-04T10:00:00+09:00'
  });
  assert.equal(artifact.strict_portfolio_pass, false);
  assert.equal(artifact.purchase_confirmation, 'NOT_CONFIRMED');
  assert.equal(artifact.no_future_leakage, true);
  assert.equal(artifact.union_size, 18);
});
