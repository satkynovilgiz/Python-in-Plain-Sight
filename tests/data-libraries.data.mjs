import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { rest } from '../content/lessons.ts';
import { weekExample } from '../content/numpy-week.ts';
import { attendanceSummary, statsExample } from '../content/club-events.ts';

const python = process.env.PIPS_DATA_PYTHON ?? 'python3';
function run(code) {
  const result = spawnSync(python, ['-c', code], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.trimEnd();
}

test('NumPy and a Python loop agree on the total; multiplication preserves the stated distinction', () => {
  assert.equal(run(weekExample + '\nprint(counts.shape, counts.dtype)'), '20\n20\n(7,) int64');
  const lesson = rest.find(item => item.id === 'numpy-arrays');
  assert.equal(run(lesson.example), lesson.output);
  assert.equal(run(lesson.solution), '8\n16');
});

test('pandas executes the published transformations and keeps the look-alike meetings', () => {
  const lesson = rest.find(item => item.id === 'pandas-lab');
  assert.equal(run(lesson.example), lesson.output);
  const output = run(lesson.solution);
  assert.match(output, /^\[\]\n/);
  assert.match(output, /m04\s+2026-09-11/);
  assert.match(output, /m05\s+2026-09-15/);
});

test('statistics computed in Python match the two chart states', () => {
  for (const includeLarge of [true, false]) {
    const value = attendanceSummary(includeLarge);
    const code = includeLarge ? statsExample : statsExample.replace('include_large = True', 'include_large = False');
    assert.equal(run(code), 'Mean: ' + value.mean.toFixed(2) + ' people\nMedian: ' + value.median.toFixed(2) + ' people\nRange: ' + value.range + ' people');
  }
});
