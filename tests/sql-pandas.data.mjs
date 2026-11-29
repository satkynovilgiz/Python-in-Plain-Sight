import assert from 'node:assert/strict';
import test from 'node:test';
import { spawnSync } from 'node:child_process';
import { rankedEventTypes, sqlPandasExample, sqlPandasSolution } from '../content/sql-pandas.ts';

test('real SQLite and pandas agree with the displayed results and exercise answer', () => {
  const python = process.env.PIPS_DATA_PYTHON ?? 'python3';
  for (const [source, wanted] of [
    [sqlPandasExample, rankedEventTypes],
    [sqlPandasSolution, [['workshop', 5, 15.4]]],
  ]) {
    const run = spawnSync(python, ['-c', source], { encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    assert.equal(run.stdout.trimEnd(), wanted.map(([name, meetings, mean]) => name + ': ' + Number(mean).toFixed(2) + ' (' + meetings + ' meetings)').join('\n'));
  }
});
