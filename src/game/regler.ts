import type { Fall, KategoriId, Ledtrad, Ref, Tilldelning } from './typer.ts';

// Vilken person en referens pekar på i en given tilldelning
export function vem(ref: Ref, t: Tilldelning): string | undefined {
  if ('person' in ref) return ref.person;
  for (const [person, val] of Object.entries(t)) {
    if (val[ref.kat] === ref.post) return person;
  }
  return undefined;
}

export function stammer(l: Ledtrad, t: Tilldelning): boolean {
  const a = vem(l.pastaende.a, t);
  const b = vem(l.pastaende.b, t);
  if (a === undefined || b === undefined) return false;
  return l.pastaende.typ === 'samma' ? a === b : a !== b;
}

export function skyldig(fall: Fall, t: Tilldelning): string | undefined {
  return vem(fall.brott, t);
}

// Sant om tilldelningen går ihop med alla ledtrådar. I lögnarfall
// ska allt den skyldige säger vara falskt och allt annat sant.
export function gårIhop(fall: Fall, t: Tilldelning): boolean {
  const s = skyldig(fall, t);
  return fall.ledtradar.every((l) => {
    const ljuger = fall.lognare === true && l.av !== undefined && l.av === s;
    return stammer(l, t) !== ljuger;
  });
}

export function sammaTilldelning(a: Tilldelning, b: Tilldelning): boolean {
  return Object.keys(a).every((p) =>
    Object.entries(a[p]).every(([k, v]) => b[p]?.[k as KategoriId] === v),
  );
}
