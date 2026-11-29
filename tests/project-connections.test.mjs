import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { projectConnections } from '../content/project-connections.ts';

for (const connection of projectConnections) {
  test(`${connection.anchor} excerpt matches the downloadable project`, () => {
    const source = readFileSync(new URL(`../public/projects/${connection.project}/solution.py`, import.meta.url), 'utf8');
    const lines = connection.code.split('\n');
    assert(source.includes(lines.map(line => '        ' + line).join('\n')));
  });
}
