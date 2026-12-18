import { gårIhop } from './regler.ts';
import type { Fall, Tilldelning } from './typer.ts';

function permutationer<T>(lista: T[]): T[][] {
  if (lista.length <= 1) return [lista];
  return lista.flatMap((x, i) =>
    permutationer([...lista.slice(0, i), ...lista.slice(i + 1)]).map((r) => [x, ...r]),
  );
}

// Går igenom alla möjliga tilldelningar och returnerar de som går ihop.
// 4 personer och 3 kategorier ger 24³ ≈ 14 000 fall, så rå kraft räcker.
export function allaLosningar(fall: Fall, max = Infinity): Tilldelning[] {
  const personer = fall.personer.map((p) => p.id);
  const perKat = fall.kategorier.map((k) => ({
    id: k.id,
    varianter: permutationer(k.poster.map((p) => p.id)),
  }));
  const hittade: Tilldelning[] = [];

  const steg = (i: number, t: Tilldelning): boolean => {
    if (i === perKat.length) {
      if (gårIhop(fall, t)) hittade.push(structuredClone(t));
      return hittade.length < max;
    }
    for (const variant of perKat[i].varianter) {
      personer.forEach((p, j) => (t[p][perKat[i].id] = variant[j]));
      if (!steg(i + 1, t)) return false;
    }
    personer.forEach((p) => delete t[p][perKat[i].id]);
    return true;
  };

  const start: Tilldelning = Object.fromEntries(personer.map((p) => [p, {}]));
  steg(0, start);
  return hittade;
}

// Ett fall är rättvist om det har exakt en lösning
export function antalLosningar(fall: Fall): number {
  return allaLosningar(fall, 2).length;
}
