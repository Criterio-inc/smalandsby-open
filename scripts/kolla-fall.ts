// Granskar fallen när de skrivs: node scripts/kolla-fall.ts [nr]
// Visar antal lösningar, vem som är skyldig och vilka ledtrådar som inte behövs.
import { allaFall } from '../src/fall/index.ts';
import { allaLosningar } from '../src/game/losare.ts';
import { sammaTilldelning, skyldig } from '../src/game/regler.ts';

const nr = Number(process.argv[2]) || undefined;

for (const fall of allaFall.filter((f) => !nr || f.nr === nr)) {
  const l = allaLosningar(fall);
  const ok = l.length === 1 && sammaTilldelning(fall.losning, l[0]);
  console.log(`\nFall ${fall.nr} ${fall.titel}: ${l.length} lösning(ar)${ok ? ', stämmer med facit' : ''}`);
  if (l.length > 1) {
    for (const t of l.slice(0, 4)) console.log('  ', JSON.stringify(t), 'skyldig:', skyldig(fall, t));
  }
  fall.ledtradar.forEach((led, i) => {
    const utan = { ...fall, ledtradar: fall.ledtradar.filter((_, j) => j !== i) };
    if (allaLosningar(utan, 2).length === 1) console.log(`  onödig: ${i + 1} "${led.text}"`);
  });
}
