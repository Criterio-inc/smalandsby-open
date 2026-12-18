import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fall01 } from '../src/fall/fall01.ts';
import { aterkoppling, prova } from '../src/game/anklagelse.ts';
import { block, fel, nyckel, satt, tips, tryck, type Anteckningar } from '../src/game/anteckningar.ts';

const n = nyckel;

test('rutnätet har tre block: person×plats, person×föremål, föremål×plats', () => {
  const b = block(fall01);
  assert.deepEqual(b.map((rad) => rad.map((x) => `${x.rad.id}×${x.kol.id}`)), [
    ['person×plats', 'person×foremal'],
    ['foremal×plats'],
  ]);
});

test('ett tryck stegar tom → kryss → bock → tom', () => {
  const k = n('person', 'ek', 'plats', 'kyrkan');
  let a: Anteckningar = {};
  a = tryck(fall01, a, k);
  assert.equal(a[k].v, 'kryss');
  a = tryck(fall01, a, k);
  assert.equal(a[k].v, 'bock');
  a = tryck(fall01, a, k);
  assert.equal(a[k], undefined);
});

test('bocken sprider kryss i sin rad och kolumn, bara i sitt block', () => {
  const a = satt(fall01, {}, n('person', 'berglund', 'plats', 'hamnen'), 'bock');
  for (const plats of ['kyrkan', 'kvarnen']) assert.deepEqual(a[n('person', 'berglund', 'plats', plats)], { v: 'kryss', auto: true });
  for (const p of ['lund', 'ek']) assert.deepEqual(a[n('person', p, 'plats', 'hamnen')], { v: 'kryss', auto: true });
  assert.equal(Object.keys(a).length, 5);
});

test('spridda kryss försvinner med sin bock men egna kryss står kvar', () => {
  let a = satt(fall01, {}, n('person', 'lund', 'plats', 'kvarnen'), 'kryss');
  a = satt(fall01, a, n('person', 'berglund', 'plats', 'hamnen'), 'bock');
  a = satt(fall01, a, n('person', 'berglund', 'plats', 'hamnen'), 'tom');
  assert.deepEqual(Object.keys(a), [n('person', 'lund', 'plats', 'kvarnen')]);
});

test('ett kryss som två bockar delar finns kvar när den ena tas bort', () => {
  let a = satt(fall01, {}, n('person', 'berglund', 'plats', 'hamnen'), 'bock');
  a = satt(fall01, a, n('person', 'lund', 'plats', 'kyrkan'), 'bock');
  a = satt(fall01, a, n('person', 'lund', 'plats', 'kyrkan'), 'tom');
  assert.equal(a[n('person', 'berglund', 'plats', 'kyrkan')].v, 'kryss');
});

test('fel hittar bock och kryss som säger emot lösningen', () => {
  let a = satt(fall01, {}, n('person', 'ek', 'plats', 'kyrkan'), 'bock');
  a = satt(fall01, a, n('foremal', 'ara', 'plats', 'kvarnen'), 'kryss');
  // Eks felaktiga bock sprider också felaktiga kryss (Ek vid kvarnen, Lund i kyrkan)
  assert.deepEqual(fel(fall01, a).sort(), [
    n('foremal', 'ara', 'plats', 'kvarnen'),
    n('person', 'ek', 'plats', 'kvarnen'),
    n('person', 'ek', 'plats', 'kyrkan'),
    n('person', 'lund', 'plats', 'kyrkan'),
  ]);
});

test('tips pekar först ut fel och sedan nästa bock', () => {
  const felaktig = satt(fall01, {}, n('person', 'berglund', 'plats', 'kyrkan'), 'bock');
  assert.equal(tips(fall01, felaktig).typ, 'fel');
  assert.deepEqual(tips(fall01, {}), { typ: 'bock', nyckel: n('person', 'berglund', 'plats', 'hamnen') });
});

test('tips säger klart när alla bockar sitter', () => {
  let a: Anteckningar = {};
  for (let i = 0; i < 20; i++) {
    const t = tips(fall01, a);
    if (t.typ !== 'bock') break;
    a = satt(fall01, a, t.nyckel, 'bock');
  }
  assert.equal(tips(fall01, a).typ, 'klart');
  assert.equal(fel(fall01, a).length, 0);
});

test('anklagelse: rätt svar och ledtråd vid fel', () => {
  assert.deepEqual(prova(fall01, { person: 'ek', plats: 'kvarnen', foremal: 'ara' }), { ratt: true, fel: [] });
  const ettFel = prova(fall01, { person: 'ek', plats: 'kvarnen', foremal: 'brevkniv' });
  assert.deepEqual(ettFel.fel, ['foremal']);
  assert.equal(aterkoppling(ettFel), 'Nästan. Allt utom föremålet stämmer.');
  assert.equal(aterkoppling(prova(fall01, { person: 'lund', plats: 'kyrkan', foremal: 'ara' })), 'Inte riktigt. Titta en gång till på personen och platsen.');
});
