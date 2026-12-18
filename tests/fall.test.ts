import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allaFall as byFall } from '../src/fall/index.ts';
import { julFall } from '../src/jul/index.ts';

// Både Smålandsbys fall och julkalenderns luckor
const allaFall = [...byFall, ...julFall];
import { allaLosningar } from '../src/game/losare.ts';
import { sammaTilldelning, skyldig } from '../src/game/regler.ts';
import type { Fall } from '../src/game/typer.ts';

function kontrolleraReferenser(fall: Fall) {
  const personer = new Set(fall.personer.map((p) => p.id));
  const poster = new Map(fall.kategorier.map((k) => [k.id, new Set(k.poster.map((p) => p.id))]));
  const refOk = (r: Fall['brott']) =>
    'person' in r ? personer.has(r.person) : (poster.get(r.kat)?.has(r.post) ?? false);
  assert.ok(refOk(fall.brott), `${fall.id}: brottet pekar på något som inte finns`);
  for (const l of fall.ledtradar) {
    assert.ok(refOk(l.pastaende.a) && refOk(l.pastaende.b), `${fall.id}: okänd referens i "${l.text}"`);
    if (l.av) assert.ok(personer.has(l.av), `${fall.id}: okänd talare i "${l.text}"`);
  }
  for (const k of fall.kategorier) {
    assert.equal(k.poster.length, fall.personer.length, `${fall.id}: ${k.id} har fel antal poster`);
  }
}

for (const fall of allaFall) {
  test(`fall ${fall.nr} (${fall.id}) har giltiga referenser`, () => kontrolleraReferenser(fall));

  test(`fall ${fall.nr} (${fall.id}) har exakt en lösning och den stämmer med facit`, () => {
    const losningar = allaLosningar(fall);
    assert.equal(losningar.length, 1, `${fall.id} har ${losningar.length} lösningar`);
    assert.ok(sammaTilldelning(fall.losning, losningar[0]), `${fall.id}: lösaren och facit skiljer sig`);
  });

  test(`fall ${fall.nr} (${fall.id}) behöver varje ledtråd`, () => {
    // En ledtråd som går att stryka utan att fler lösningar uppstår är onödig
    fall.ledtradar.forEach((l, i) => {
      const utan = { ...fall, ledtradar: fall.ledtradar.filter((_, j) => j !== i) };
      assert.ok(allaLosningar(utan, 2).length > 1, `${fall.id}: ledtråd ${i + 1} behövs inte ("${l.text}")`);
    });
  });
}

test('fall 1: Ek är skyldig', () => {
  assert.equal(skyldig(byFall[0], byFall[0].losning), 'ek');
});

test('anslagstavlans trådar pekar bara bakåt till fall som finns', () => {
  for (const bok of [byFall, julFall]) {
  const nummer = new Set(bok.map((f) => f.nr));
  for (const f of bok) {
    assert.ok(f.tavla?.lapp, `fall ${f.nr} saknar lapp`);
    assert.ok(f.tavla.lapp.length <= 50, `fall ${f.nr}: lappen är för lång`);
    for (const k of f.tavla.kopplar ?? []) assert.ok(nummer.has(k) && k < f.nr, `fall ${f.nr} kopplar till ${k}`);
  }
  }
});

test('ingresserna är korta nog för en rad på telefonen', () => {
  for (const f of allaFall) assert.ok(f.ingress.length <= 44, `fall ${f.nr}: ingressen har ${f.ingress.length} tecken`);
});
