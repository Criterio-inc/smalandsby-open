// Hittar nästa slutsats som går att dra ur ledtrådarna och anteckningarna, och förklarar den i ord.
// Används av Tips, så att spelaren ser hur man tänker i stället för att bara få en ruta utpekad.
import { block, fel, nyckel, sant, type Anteckningar, type AxelId, type Block } from './anteckningar.ts';
import { allaLosningar } from './losare.ts';
import { skyldig } from './regler.ts';
import type { Fall, Ref } from './typer.ts';

export interface Steg {
  typ: 'steg';
  nyckel: string;
  varde: 'bock' | 'kryss';
  forklaring: string;
}

export type Forklaring =
  | Steg
  | { typ: 'fel'; nyckel: string; forklaring: string }
  | { typ: 'klart'; forklaring: string }
  | { typ: 'fast'; nyckel?: string; forklaring: string };

type Kunskap = Map<string, boolean>; // cellnyckel → hör ihop (true) eller inte (false)
interface Punkt { axel: AxelId; id: string }

const punkt = (r: Ref): Punkt => ('person' in r ? { axel: 'person', id: r.person } : { axel: r.kat, id: r.post });

function namn(fall: Fall, p: Punkt): string {
  if (p.axel === 'person') return fall.personer.find((x) => x.id === p.id)!.namn;
  const n = fall.kategorier.find((k) => k.id === p.axel)!.poster.find((x) => x.id === p.id)!.namn;
  // Platser och föremål skrivs med liten bokstav och bestämd form mitt i meningen, utom egennamn
  if (n.startsWith('Nyström')) return n;
  const liten = n[0].toLowerCase() + n.slice(1);
  return BESTAMD[liten] ?? liten;
}

const BESTAMD: Record<string, string> = {
  åra: 'åran', ljusstake: 'ljusstaken', brevkniv: 'brevkniven', cykel: 'cykeln', korg: 'korgen', paraply: 'paraplyet',
  lykta: 'lyktan', nycklar: 'nycklarna', stege: 'stegen', kikare: 'kikaren', termos: 'termosen', handskar: 'handskarna',
  spade: 'spaden', fiskespö: 'fiskespöt', hink: 'hinken', sockenbok: 'sockenboken', förstoringsglas: 'förstoringsglaset',
  karta: 'kartan', hacka: 'hackan', psalmbok: 'psalmboken', dagbok: 'dagboken', brev: 'breven', penna: 'pennan',
  hammare: 'hammaren', paket: 'paketet', fotografi: 'fotografiet', ficklampa: 'ficklampan', fraktsedel: 'fraktsedeln',
  järnnyckel: 'järnnyckeln', kväll: 'kvällen', gryning: 'gryningen', morgon: 'morgonen', middag: 'middagstid',
  eftermiddag: 'eftermiddagen',
};

const stor = (s: string) => s[0].toUpperCase() + s.slice(1);

// Rutan där två punkter möts, i rätt riktning för rutnätet
function cell(blocken: Block[], a: Punkt, b: Punkt): string | undefined {
  for (const bl of blocken) {
    if (bl.rad.id === a.axel && bl.kol.id === b.axel) return nyckel(a.axel, a.id, b.axel, b.id);
    if (bl.rad.id === b.axel && bl.kol.id === a.axel) return nyckel(b.axel, b.id, a.axel, a.id);
  }
  return undefined;
}

function kunskap(a: Anteckningar): Kunskap {
  const k: Kunskap = new Map();
  for (const [n, c] of Object.entries(a)) k.set(n, c.v === 'bock');
  return k;
}

export function forklara(fall: Fall, a: Anteckningar): Forklaring {
  const f = fel(fall, a);
  if (f.length) {
    return { typ: 'fel', nyckel: f[0], forklaring: 'Den markerade rutan går inte ihop med ledtrådarna. Ändra den eller tryck på ångra.' };
  }
  const blocken = block(fall).flat();
  const k = kunskap(a);
  const axlar: { axel: AxelId; ids: string[] }[] = [
    { axel: 'person', ids: fall.personer.map((p) => p.id) },
    ...fall.kategorier.map((kat) => ({ axel: kat.id as AxelId, ids: kat.poster.map((p) => p.id) })),
  ];
  const hamta = (x: Punkt, y: Punkt) => {
    const n = cell(blocken, x, y);
    return n === undefined ? undefined : k.get(n);
  };
  const N = (p: Punkt) => namn(fall, p);
  const steg = (x: Punkt, y: Punkt, ja: boolean, forklaring: string): Steg | undefined => {
    const n = cell(blocken, x, y);
    if (!n || k.get(n) === ja) return undefined;
    return { typ: 'steg', nyckel: n, varde: ja ? 'bock' : 'kryss', forklaring };
  };

  // 1. Ledtrådar som går att föra in direkt. I lögnarfall bara fakta och det som sägs av någon som bevisat är oskyldig
  // (eller av den skyldige, vars ord då betyder motsatsen).
  const brott = punkt(fall.brott);
  for (const [i, l] of fall.ledtradar.entries()) {
    let sanning = true;
    let tillagg = '';
    if (fall.lognare && l.av) {
      const talare: Punkt = { axel: 'person', id: l.av };
      const vidBrottet = brott.axel === 'person' ? undefined : hamta(talare, brott);
      if (vidBrottet === undefined) continue;
      const tn = N(talare);
      if (vidBrottet) {
        sanning = false;
        tillagg = ` ${tn} är skyldig och ljuger, så det är tvärtom.`;
      } else {
        tillagg = ` ${tn} kan inte vara skyldig, så det ${tn} säger stämmer.`;
      }
    }
    const x = punkt(l.pastaende.a);
    const y = punkt(l.pastaende.b);
    const ihop = (l.pastaende.typ === 'samma') === sanning;
    const s = steg(x, y, ihop, `Ledtråd ${i + 1}: ${l.text}${tillagg} Alltså hör ${N(x)} ${ihop ? 'ihop med' : 'inte ihop med'} ${N(y)}.`);
    if (s) return s;
  }

  // 2. En bock utesluter resten av raden och kolumnen i samma block
  for (const bl of blocken) {
    for (const r of bl.rad.poster) {
      for (const c of bl.kol.poster) {
        const x = { axel: bl.rad.id, id: r };
        const y = { axel: bl.kol.id, id: c };
        if (hamta(x, y) !== true) continue;
        for (const c2 of bl.kol.poster.filter((z) => z !== c)) {
          const s = steg(x, { axel: bl.kol.id, id: c2 }, false, `${stor(N(x))} hör ihop med ${N(y)}, och bara en sak kan höra ihop med ${N(x)}. Alltså inte med ${N({ axel: bl.kol.id, id: c2 })}.`);
          if (s) return s;
        }
        for (const r2 of bl.rad.poster.filter((z) => z !== r)) {
          const s = steg({ axel: bl.rad.id, id: r2 }, y, false, `${stor(N(y))} hör redan ihop med ${N(x)}. Alltså inte med ${N({ axel: bl.rad.id, id: r2 })}.`);
          if (s) return s;
        }
      }
    }
  }

  // 3. Bara en möjlighet kvar i en rad eller kolumn
  for (const bl of blocken) {
    const linjer: { fast: Punkt; ovriga: Punkt[] }[] = [
      ...bl.rad.poster.map((r) => ({ fast: { axel: bl.rad.id, id: r }, ovriga: bl.kol.poster.map((c) => ({ axel: bl.kol.id, id: c })) })),
      ...bl.kol.poster.map((c) => ({ fast: { axel: bl.kol.id, id: c }, ovriga: bl.rad.poster.map((r) => ({ axel: bl.rad.id, id: r })) })),
    ];
    for (const { fast, ovriga } of linjer) {
      const okanda = ovriga.filter((o) => hamta(fast, o) === undefined);
      if (okanda.length === 1 && ovriga.every((o) => hamta(fast, o) !== true)) {
        const uteslutna = ovriga.filter((o) => o !== okanda[0]).map(N);
        const lista = uteslutna.length > 1 ? `${uteslutna.slice(0, -1).join(', ')} och ${uteslutna.at(-1)}` : uteslutna[0];
        const s = steg(fast, okanda[0], true, `${stor(N(fast))} kan inte höra ihop med ${lista}. Då återstår bara ${N(okanda[0])}.`);
        if (s) return s;
      }
    }
  }

  // 4. Slutsatser över blocken: hör x ihop med y, och y med z, så hör x ihop med z
  for (const X of axlar) for (const Y of axlar) for (const Z of axlar) {
    if (X.axel === Y.axel || Y.axel === Z.axel || X.axel === Z.axel) continue;
    for (const xi of X.ids) for (const yi of Y.ids) {
      const x = { axel: X.axel, id: xi };
      const y = { axel: Y.axel, id: yi };
      if (hamta(x, y) !== true) continue;
      for (const zi of Z.ids) {
        const z = { axel: Z.axel, id: zi };
        const yz = hamta(y, z);
        if (yz === undefined) continue;
        const s = steg(x, z, yz, `${stor(N(x))} hör ihop med ${N(y)}, och ${N(y)} hör ${yz ? '' : 'inte '}ihop med ${N(z)}. Alltså hör ${N(x)} ${yz ? '' : 'inte '}ihop med ${N(z)}.`);
        if (s) return s;
      }
    }
  }

  // 5. Lögnarfall: pröva vem som ljuger. Bara ett antagande går ihop med alla ledtrådar.
  if (fall.lognare && brott.axel !== 'person') {
    const kand = fall.personer.map((p) => p.id).filter((p) => hamta({ axel: 'person', id: p }, brott) !== false);
    const kand2 = kand.filter((p) => hamta({ axel: 'person', id: p }, brott) !== true);
    if (kand2.length === kand.length && kand.length > 1) {
      const antag = (p: string, l = fall.ledtradar) =>
        allaLosningar({ ...fall, ledtradar: [{ text: '', pastaende: { typ: 'samma', a: { person: p }, b: fall.brott } }, ...l] }, 1).length > 0;
      const mojliga = kand.filter((p) => antag(p));
      if (mojliga.length === 1) {
        const ratt = mojliga[0];
        const motsagelser = kand.filter((p) => p !== ratt).map((p) => {
          const L = fall.ledtradar;
          for (let i = 0; i < L.length; i++) {
            if (!antag(p, [L[i]])) return `Om ${N({ axel: 'person', id: p })} ljög skulle ledtråd ${i + 1} inte stämma.`;
          }
          for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
            if (!antag(p, [L[i], L[j]])) return `Om ${N({ axel: 'person', id: p })} ljög skulle ledtråd ${i + 1} och ${j + 1} säga emot varandra.`;
          }
          return `Om ${N({ axel: 'person', id: p })} ljög skulle ledtrådarna inte gå ihop.`;
        });
        const r: Punkt = { axel: 'person', id: ratt };
        const st = steg(r, brott, true, `Pröva vem som ljuger. ${motsagelser.join(' ')} Bara om ${N(r)} ljuger går allt ihop. Alltså hör ${N(r)} ihop med ${N(brott)}.`);
        if (st) return st;
      }
    }
  }

  // Klart: säg vem det är
  const s = skyldig(fall, fall.losning)!;
  const sP: Punkt = { axel: 'person', id: s };
  if (brott.axel !== 'person' && hamta(sP, brott) === true) {
    const vad = brott.axel === 'plats' ? `Brottet skedde vid ${N(brott)}` : `Brottet begicks med ${N(brott)}`;
    return { typ: 'klart', forklaring: `${vad}, och det hör ihop med ${N(sP)}. Pröva lösningen!` };
  }

  // Inget enkelt steg kvar: peka på nästa ruta som ska ha bock
  for (const bl of blocken) for (const r of bl.rad.poster) for (const c of bl.kol.poster) {
    const n = nyckel(bl.rad.id, r, bl.kol.id, c);
    if (sant(fall, n) && k.get(n) !== true) {
      return {
        typ: 'fast',
        nyckel: n,
        forklaring: fall.lognare
          ? 'Här behöver du pröva en tanke: anta att en av de misstänkta ljuger och se om resten går ihop. Den markerade rutan ska ha en bock.'
          : 'Här behöver du kombinera flera ledtrådar. Den markerade rutan ska ha en bock.',
      };
    }
  }
  return { typ: 'klart', forklaring: 'Anteckningarna är kompletta. Pröva lösningen!' };
}
