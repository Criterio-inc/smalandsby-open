// Spelarens anteckningar i rutnätet. Rena funktioner, inget DOM.
import type { Fall, KategoriId } from './typer.ts';

export type AxelId = 'person' | KategoriId;
export type Varde = 'tom' | 'kryss' | 'bock';

export interface Cell {
  v: Varde;
  // Kryss som en bock satte ut av sig själv
  auto?: boolean;
}

export interface Axel {
  id: AxelId;
  poster: string[];
}

export interface Block {
  rad: Axel;
  kol: Axel;
}

// Nyckel per ruta: "person:ek|plats:kvarnen"
export type Anteckningar = Record<string, Cell>;

export function nyckel(radAxel: AxelId, rad: string, kolAxel: AxelId, kol: string): string {
  return `${radAxel}:${rad}|${kolAxel}:${kol}`;
}

export function delaNyckel(n: string) {
  const [r, k] = n.split('|');
  const [radAxel, rad] = r.split(':');
  const [kolAxel, kol] = k.split(':');
  return { radAxel: radAxel as AxelId, rad, kolAxel: kolAxel as AxelId, kol };
}

// Trappstegsrutnätet: kolumner K1..Kn, rader person, Kn, Kn-1 … K2.
// Med plats och föremål blir det person×plats, person×föremål och föremål×plats.
export function block(fall: Fall): Block[][] {
  const kat: Axel[] = fall.kategorier.map((k) => ({ id: k.id, poster: k.poster.map((p) => p.id) }));
  const person: Axel = { id: 'person', poster: fall.personer.map((p) => p.id) };
  const rader = [person, ...kat.slice(1).reverse()];
  return rader.map((rad, r) => kat.slice(0, kat.length - r).map((kol) => ({ rad, kol })));
}

function allaBlock(fall: Fall): Block[] {
  return block(fall).flat();
}

function blockFor(fall: Fall, n: string): Block {
  const { radAxel, kolAxel } = delaNyckel(n);
  const b = allaBlock(fall).find((b) => b.rad.id === radAxel && b.kol.id === kolAxel);
  if (!b) throw new Error(`Okänd ruta ${n}`);
  return b;
}

const varde = (a: Anteckningar, n: string): Varde => a[n]?.v ?? 'tom';

// Lägger ut kryss från alla bockar i blocket på nytt, efter att gamla
// automatiska kryss tagits bort. Då försvinner kryss vars bock togs bort.
function spridIBlock(a: Anteckningar, b: Block): void {
  const nycklar = b.rad.poster.flatMap((r) => b.kol.poster.map((k) => nyckel(b.rad.id, r, b.kol.id, k)));
  for (const n of nycklar) if (a[n]?.auto) delete a[n];
  for (const r of b.rad.poster) {
    for (const k of b.kol.poster) {
      if (varde(a, nyckel(b.rad.id, r, b.kol.id, k)) !== 'bock') continue;
      const grannar = [
        ...b.kol.poster.filter((x) => x !== k).map((x) => nyckel(b.rad.id, r, b.kol.id, x)),
        ...b.rad.poster.filter((x) => x !== r).map((x) => nyckel(b.rad.id, x, b.kol.id, k)),
      ];
      for (const g of grannar) if (varde(a, g) === 'tom') a[g] = { v: 'kryss', auto: true };
    }
  }
}

export function satt(fall: Fall, a: Anteckningar, n: string, v: Varde): Anteckningar {
  const ny = { ...a };
  if (v === 'tom') delete ny[n];
  else ny[n] = { v };
  spridIBlock(ny, blockFor(fall, n));
  return ny;
}

// Ett tryck stegar tom → kryss → bock → tom
export function tryck(fall: Fall, a: Anteckningar, n: string): Anteckningar {
  const nasta: Record<Varde, Varde> = { tom: 'kryss', kryss: 'bock', bock: 'tom' };
  return satt(fall, a, n, nasta[varde(a, n)]);
}

// Hör radens och kolumnens poster ihop i lösningen?
export function sant(fall: Fall, n: string): boolean {
  const { radAxel, rad, kolAxel, kol } = delaNyckel(n);
  return Object.entries(fall.losning).some(([person, val]) => {
    const har = (axel: AxelId, id: string) => (axel === 'person' ? person === id : val[axel] === id);
    return har(radAxel, rad) && har(kolAxel, kol);
  });
}

// Rutor där anteckningen säger emot lösningen
export function fel(fall: Fall, a: Anteckningar): string[] {
  return Object.entries(a)
    .filter(([n, c]) => (c.v === 'bock') !== sant(fall, n))
    .map(([n]) => n);
}

export type Tips = { typ: 'fel'; nyckel: string } | { typ: 'bock'; nyckel: string } | { typ: 'klart' };

// Först pekas fel ut. Annars visas nästa bock som saknas.
export function tips(fall: Fall, a: Anteckningar): Tips {
  const f = fel(fall, a);
  if (f.length) return { typ: 'fel', nyckel: f[0] };
  for (const b of allaBlock(fall)) {
    for (const r of b.rad.poster) {
      for (const k of b.kol.poster) {
        const n = nyckel(b.rad.id, r, b.kol.id, k);
        if (sant(fall, n) && varde(a, n) !== 'bock') return { typ: 'bock', nyckel: n };
      }
    }
  }
  return { typ: 'klart' };
}
