import assert from 'node:assert/strict';
import test from 'node:test';
import { readStudy } from '../app/study-history.ts';
import { sections } from '../content/course.ts';

const parse = value => readStudy(value, ['functions', 'strings'], sections);
const old = {
  bookmarks: ['lesson:strings'], done: ['strings'], notes: { 'lesson:functions': '  Моя заметка\nещё строка  ' },
  drafts: { functions: 'def double(n):\n    return n * 2\nprint(double(12))\n' },
  last: { id: 'functions', section: 'practice', offset: 30 }, project: 'attendance',
};

test('older history gets an empty shelf and preserves all prior data', () => {
  assert.deepEqual(parse(old), { ...old, practiceAgain: [] });
  assert(!Object.hasOwn(old, 'practiceAgain'));
});

test('export and import keep the exercise, Russian note, and exact draft', () => {
  const withPractice = { ...parse(old), practiceAgain: ['functions'] };
  assert.deepEqual(parse(JSON.parse(JSON.stringify(withPractice))), withPractice);
  assert.equal(parse({ ...old, practiceAgain: {} }), undefined);
});
