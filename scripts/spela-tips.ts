// Spelar ett fall enbart med förklarande tips: node scripts/spela-tips.ts <nr> [--tyst]
import { allaFall } from '../src/fall/index.ts';
import { satt, type Anteckningar } from '../src/game/anteckningar.ts';
import { forklara } from '../src/game/forklara.ts';

const nr = Number(process.argv[2]);
const tyst = process.argv.includes('--tyst');
for (const fall of allaFall.filter((f) => !nr || f.nr === nr)) {
  let a: Anteckningar = {};
  let fast = 0;
  let steg = 0;
  for (let i = 0; i < 200; i++) {
    const t = forklara(fall, a);
    if (!tyst) console.log(`${t.typ.padEnd(5)} ${t.forklaring}`);
    if (t.typ === 'klart') break;
    if (t.typ === 'fel') throw new Error('fel i egna anteckningar');
    if (t.typ === 'fast') fast++;
    a = satt(fall, a, t.nyckel!, t.typ === 'steg' ? t.varde : 'bock');
    steg++;
  }
  console.log(`Fall ${fall.nr}: ${steg} steg, ${fast} gånger utan förklaring${fall.lognare ? ' (lögnare)' : ''}`);
}
