import { block, nyckel, type Anteckningar, type AxelId } from '../game/anteckningar.ts';
import type { Fall } from '../game/typer.ts';
import { ikon } from './ikoner.ts';

export interface RutnatLage {
  anteckningar: Anteckningar;
  // Rutor som just fått ett spritt kryss och ska tonas in
  nya: Set<string>;
  tips?: string;
}

function postInfo(fall: Fall, axel: AxelId, id: string) {
  if (axel === 'person') {
    const p = fall.personer.find((x) => x.id === id)!;
    return { namn: p.namn, ikon: '' };
  }
  return fall.kategorier.find((k) => k.id === axel)!.poster.find((p) => p.id === id)!;
}

export function ritaRutnat(fall: Fall, lage: RutnatLage): string {
  const kat = fall.kategorier;
  const antalKol = kat.reduce((s, k) => s + k.poster.length, 0);
  const rubriker = kat
    .map((k, i) => `<th colspan="${k.poster.length}" class="katrubrik${i > 0 ? ' avdelare' : ''}"><span>${k.namn}</span></th>`)
    .join('');
  const kolumner = kat
    .flatMap((k, i) =>
      k.poster.map((p, j) => `<th class="kol${i > 0 && j === 0 ? ' avdelare' : ''}">${ikon(p.ikon)}<span>${p.namn}</span></th>`),
    )
    .join('');

  const rader = block(fall)
    .map((radBlock, r) => {
      const radAxel = radBlock[0].rad;
      return radAxel.poster
        .map((id, i) => {
          const info = postInfo(fall, radAxel.id, id);
          const etikett = radAxel.id === 'person' ? info.namn : `${ikon(info.ikon)}<span>${info.namn}</span>`;
          let tackta = 0;
          const celler = radBlock
            .flatMap((b, bi) =>
              b.kol.poster.map((kolId, j) => {
                tackta++;
                const n = nyckel(radAxel.id, id, b.kol.id, kolId);
                const c = lage.anteckningar[n];
                const klass = [
                  'cell',
                  c?.v ?? '',
                  c?.auto ? 'auto' : '',
                  lage.nya.has(n) ? 'sprid' : '',
                  lage.tips === n ? 'tipsruta' : '',
                  bi > 0 && j === 0 ? 'avdelare' : '',
                ].filter(Boolean).join(' ');
                return `<td class="${klass}" data-n="${n}"></td>`;
              }),
            )
            .join('');
          const tom = antalKol - tackta ? `<td class="tom" colspan="${antalKol - tackta}"></td>` : '';
          return `<tr class="${r > 0 && i === 0 ? 'nygrupp' : ''}"><th class="rad${radAxel.id === 'person' ? '' : ' radpost'}">${etikett}</th>${celler}${tom}</tr>`;
        })
        .join('');
    })
    .join('');

  // Långa namn ställs på högkant så att de inte krockar
  const langa = kat.some((k) => k.poster.some((p) => p.namn.length > 9));
  return `<table class="rutnat${langa ? ' staende' : ''}">
    <thead><tr><th></th>${rubriker}</tr><tr><th></th>${kolumner}</tr></thead>
    <tbody>${rader}</tbody>
  </table>`;
}
