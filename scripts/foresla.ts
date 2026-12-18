// Föreslår ledtrådar till ett fall utifrån facit: node scripts/foresla.ts <nr> [frö] [antal frön]
// Lägger till slumpade sanna påståenden (och lögner från den skyldige i lögnarfall)
// tills fallet har exakt en lösning, och stryker sedan allt som inte behövs.
import { allaFall } from '../src/fall/index.ts';
import { julFall } from '../src/jul/index.ts';
import { allaLosningar } from '../src/game/losare.ts';
import { skyldig, vem } from '../src/game/regler.ts';
import { blanda, mulberry32 } from '../src/game/slump.ts';
import type { Fall, Ledtrad, Ref } from '../src/game/typer.ts';

// Julens luckor anges som j1, j2 …
const arg = process.argv[2];
const nr = Number(arg.replace(/^j/, ''));
const forsta = Number(process.argv[3] ?? 1);
const antal = Number(process.argv[4] ?? 6);
const fall = (arg.startsWith('j') ? julFall : allaFall).find((f) => f.nr === nr)!;
const s = skyldig(fall, fall.losning)!;

const refs: Ref[] = [
  ...fall.personer.map((p) => ({ person: p.id })),
  ...fall.kategorier.flatMap((k) => k.poster.map((p) => ({ kat: k.id, post: p.id }) as Ref)),
];
const axel = (r: Ref) => ('person' in r ? 'person' : r.kat);
const par = refs.flatMap((a, i) => refs.slice(i + 1).filter((b) => axel(a) !== axel(b)).map((b) => [a, b] as const));
const sant = (a: Ref, b: Ref) => vem(a, fall.losning) === vem(b, fall.losning);
const namn = (r: Ref) => ('person' in r ? r.person : `${r.kat}:${r.post}`);
const unik = (l: Ledtrad[]) => allaLosningar({ ...fall, ledtradar: l }, 2).length === 1;

function kandidat(slump: () => number, tvingaLogn = false): Ledtrad {
  const sannaPar = par.filter(([a, b]) => sant(a, b));
  const [a, b] = slump() < 0.35 ? sannaPar[Math.floor(slump() * sannaPar.length)] : par[Math.floor(slump() * par.length)];
  const personer = fall.personer.map((p) => p.id);
  const av = tvingaLogn ? s : slump() < 0.3 ? undefined : personer[Math.floor(slump() * personer.length)];
  const ljuger = fall.lognare === true && av === s;
  const typ = sant(a, b) !== ljuger ? 'samma' : 'inte';
  return { text: '', av, pastaende: { typ, a, b } };
}

const nyckel = (l: Ledtrad) => `${l.av}|${l.pastaende.typ}|${namn(l.pastaende.a)}|${namn(l.pastaende.b)}`;

for (let frö = forsta; frö < forsta + antal; frö++) {
  const slump = mulberry32(frö * 7919 + nr);
  let l: Ledtrad[] = [];
  if (fall.lognare) l.push(kandidat(slump, true), kandidat(slump, true));
  while (!unik(l) && l.length < 80) {
    const k = kandidat(slump);
    if (!l.some((x) => nyckel(x) === nyckel(k))) l.push(k);
  }
  // Stryk i slumpad ordning, den skyldiges lögner sist
  const ordning = blanda(l, slump).sort((x, y) => Number(x.av === s && fall.lognare) - Number(y.av === s && fall.lognare));
  for (const x of ordning) {
    const utan = l.filter((y) => y !== x);
    if (unik(utan)) l = utan;
  }
  const lognerKvar = l.filter((x) => fall.lognare && x.av === s).length;
  console.log(`\nfrö ${frö}: ${l.length} ledtrådar${fall.lognare ? `, ${lognerKvar} lögn(er) från ${s}` : ''}`);
  for (const x of l) {
    const p = x.pastaende;
    console.log(`  ${x.av ? `[${x.av}${x.av === s && fall.lognare ? ' LJUGER' : ''}]` : '[fakta]'} ${p.typ.toUpperCase()} ${namn(p.a)} ~ ${namn(p.b)}`);
  }
}
