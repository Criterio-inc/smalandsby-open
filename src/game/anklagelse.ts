import { skyldig } from './regler.ts';
import type { Fall, KategoriId } from './typer.ts';

export type Val = { person: string } & Partial<Record<KategoriId, string>>;

export interface Svar {
  ratt: boolean;
  // De delar som inte stämmer, i den ordning de bör nämnas
  fel: ('person' | KategoriId)[];
}

export function prova(fall: Fall, val: Val): Svar {
  const s = skyldig(fall, fall.losning)!;
  const fel: Svar['fel'] = [];
  if (val.person !== s) fel.push('person');
  for (const k of fall.kategorier) {
    if (val[k.id] !== fall.losning[s][k.id]) fel.push(k.id);
  }
  return { ratt: fel.length === 0, fel };
}

const delnamn: Record<string, string> = { person: 'personen', plats: 'platsen', foremal: 'föremålet', tid: 'tiden' };

// Ledtråd utan straff: säg vad som inte stämmer, men inte vad som är rätt
export function aterkoppling(svar: Svar): string {
  if (svar.ratt) return 'Det stämmer.';
  const delar = svar.fel.map((f) => delnamn[f]);
  const lista = delar.length === 1 ? delar[0] : `${delar.slice(0, -1).join(', ')} och ${delar[delar.length - 1]}`;
  if (svar.fel.length === 1) return `Nästan. Allt utom ${lista} stämmer.`;
  return `Inte riktigt. Titta en gång till på ${lista}.`;
}
