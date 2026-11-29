import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { clubCsv, clubEvents, pandasSteps } from '../content/club-events.ts';

test('download matches the synthetic data and preserves separate look-alike meetings', () => {
  assert.equal(readFileSync(new URL('../public/data/club-events.csv', import.meta.url), 'utf8'), clubCsv);
  const same = clubEvents.filter(row => row.event_type === 'workshop' && row.invited === 24 && row.attendance === 15);
  assert.deepEqual(same.map(row => row.meeting_id), ['m04', 'm05']);
  assert.notEqual(same[0].date, same[1].date);
  assert.equal(new Set(clubEvents.map(row => row.meeting_id)).size, clubEvents.length);
});

test('each pandas lab view reflects the rows selected and grouped', () => {
  assert.deepEqual(pandasSteps.map(step => step.rows.length), [14, 14, 6, 5, 1, 13, 3, 3]);
  assert(pandasSteps[2].rows.some(row => row.includes(null)));
  assert(!pandasSteps[3].rows.some(row => row.includes(null)));
  assert.deepEqual(pandasSteps.at(-1).rows, [['social', 4, 33.75], ['workshop', 5, 15.4], ['discussion', 4, 11]]);
});
