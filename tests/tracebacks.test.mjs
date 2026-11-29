import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { tracebacks } from '../content/tracebacks.ts';

for (const entry of tracebacks) {
  test(`${entry.id} example and repair match Python`, () => {
    const options = { encoding: 'utf8' };
    const failure = spawnSync('python3', ['-c', entry.code], options);
    assert.notEqual(failure.status, 0);
    assert.equal(failure.stderr.trimEnd().split('\n').at(-1), entry.error);
    const repair = spawnSync('python3', ['-c', entry.fix], options);
    assert.equal(repair.status, 0, repair.stderr);
    assert.equal(repair.stdout.trimEnd(), entry.result);
  });
}
