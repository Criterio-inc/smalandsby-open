import { test } from 'node:test';
import assert from 'node:assert/strict';
import { oppnaLuckor } from '../src/game/kalender.ts';

const dag = (ar: number, manad: number, d: number) => new Date(ar, manad - 1, d, 12);

test('i november är inga luckor öppna', () => {
  assert.equal(oppnaLuckor(dag(2026, 11, 30)), 0);
  assert.equal(oppnaLuckor(dag(2026, 3, 1)), 0);
});

test('i december öppnas en lucka per dag', () => {
  assert.equal(oppnaLuckor(dag(2026, 12, 1)), 1);
  assert.equal(oppnaLuckor(dag(2026, 12, 13)), 13);
  assert.equal(oppnaLuckor(dag(2026, 12, 24)), 24);
});

test('efter julafton och i januari–februari är alla öppna', () => {
  assert.equal(oppnaLuckor(dag(2026, 12, 31)), 24);
  assert.equal(oppnaLuckor(dag(2027, 1, 15)), 24);
  assert.equal(oppnaLuckor(dag(2027, 2, 28)), 24);
});
