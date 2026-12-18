import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allaFall as byFall } from '../src/fall/index.ts';
import { julFall } from '../src/jul/index.ts';

// Både Smålandsbys fall och julkalenderns luckor
const allaFall = [...byFall, ...julFall];
import { fel, satt, type Anteckningar } from '../src/game/anteckningar.ts';
import { forklara } from '../src/game/forklara.ts';

// Varje fall ska gå att lösa från tomma anteckningar enbart med förklarade steg, utan gissning
for (const fall of allaFall) {
  test(`fall ${fall.nr} löses steg för steg med förklaringar`, () => {
    let a: Anteckningar = {};
    for (let i = 0; i < 200; i++) {
      const t = forklara(fall, a);
      if (t.typ === 'klart') break;
      assert.equal(t.typ, 'steg', `fall ${fall.nr} fastnade: ${t.forklaring}`);
      if (t.typ !== 'steg') return;
      assert.ok(t.forklaring.length > 20);
      a = satt(fall, a, t.nyckel, t.varde);
      assert.deepEqual(fel(fall, a), [], `fall ${fall.nr}: ett förklarat steg blev fel (${t.forklaring})`);
    }
    assert.equal(forklara(fall, a).typ, 'klart');
  });
}

test('tips pekar ut egna fel först', () => {
  const fall = allaFall[0];
  const a = satt(fall, {}, 'person:ek|plats:kyrkan', 'bock');
  assert.equal(forklara(fall, a).typ, 'fel');
});
