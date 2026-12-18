import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allaLosningar } from '../src/game/losare.ts';
import { gårIhop } from '../src/game/regler.ts';
import { blanda, mulberry32 } from '../src/game/slump.ts';
import type { Fall } from '../src/game/typer.ts';

const p = (id: string) => ({ id, namn: id, roll: '' });
const post = (id: string) => ({ id, namn: id, ikon: '' });

// Litet lögnarfall: A och B, platser x och y. Brottet skedde vid x.
function lognarfall(lognare: boolean): Fall {
  return {
    id: 'prov', nr: 0, titel: '', ingress: '', upplosning: '',
    personer: [p('a'), p('b')],
    kategorier: [{ id: 'plats', namn: 'Plats', poster: [post('x'), post('y')] }],
    ledtradar: [
      // A säger att A var vid y. Om A är skyldig (vid x) är det en lögn.
      { text: 'A: jag var vid y', av: 'a', pastaende: { typ: 'samma', a: { person: 'a' }, b: { kat: 'plats', post: 'y' } } },
      // B säger att A var vid x
      { text: 'B: A var vid x', av: 'b', pastaende: { typ: 'samma', a: { person: 'a' }, b: { kat: 'plats', post: 'x' } } },
      // Fakta som alltid stämmer
      { text: 'B var inte vid x', pastaende: { typ: 'inte', a: { person: 'b' }, b: { kat: 'plats', post: 'x' } } },
    ],
    brott: { kat: 'plats', post: 'x' },
    lognare,
    losning: { a: { plats: 'x' }, b: { plats: 'y' } },
  };
}

test('utan lögnare motsäger ledtrådarna varandra', () => {
  assert.equal(allaLosningar(lognarfall(false)).length, 0);
});

test('med lögnare blir A skyldig och lögnen går ihop', () => {
  const fall = lognarfall(true);
  const l = allaLosningar(fall);
  assert.equal(l.length, 1);
  assert.equal(l[0].a.plats, 'x');
  assert.ok(gårIhop(fall, fall.losning));
});

test('mulberry32 ger samma följd för samma frö', () => {
  const a = mulberry32(42), b = mulberry32(42);
  for (let i = 0; i < 5; i++) assert.equal(a(), b());
  assert.notEqual(mulberry32(1)(), mulberry32(2)());
});

test('blanda behåller alla element och är upprepbar', () => {
  const lista = [1, 2, 3, 4, 5, 6];
  const x = blanda(lista, mulberry32(7));
  assert.deepEqual([...x].sort(), lista);
  assert.deepEqual(blanda(lista, mulberry32(7)), x);
});
