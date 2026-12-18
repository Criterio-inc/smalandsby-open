// Julkalendern: 24 luckor i blandad ordning, som en riktig adventskalender
import { ChevronLeft, Lock, Pin, createElement } from 'lucide';
import { ANTAL_LUCKOR, luckansDatum } from '../game/kalender.ts';
import { blanda, mulberry32 } from '../game/slump.ts';
import type { Fall } from '../game/typer.ts';
import { bildUrl } from './ikoner.ts';
import type { Status } from './start.ts';

const lucide = (n: Parameters<typeof createElement>[0]) => createElement(n, { 'stroke-width': 1.7 }).outerHTML;

// Samma blandning varje gång
const ordning = blanda(
  Array.from({ length: ANTAL_LUCKOR }, (_, i) => i + 1),
  mulberry32(1224),
);

export function ritaKalender(rot: HTMLElement, fall: Fall[], status: (f: Fall) => Status, oppna: number): void {
  const losta = fall.filter((f) => status(f) === 'lost').length;
  const luckor = ordning
    .map((nr) => {
      const f = fall.find((x) => x.nr === nr);
      const s: Status = f ? status(f) : 'last';
      const stangd = s === 'last';
      const bild = f?.scen && s === 'lost' ? ` style="--lucka:url('${bildUrl(f.scen)}')"` : '';
      return `<button class="lucka ${s}" data-gor="oppna" data-nr="${nr}" ${stangd || !f ? 'disabled' : ''}${bild} aria-label="Lucka ${nr}${stangd ? `, öppnas ${luckansDatum(nr)}` : ''}">
        <span class="luckanr">${nr}</span>
        ${stangd ? `<span class="luckadatum">${lucide(Lock)}${nr} dec</span>` : s === 'lost' ? '<span class="luckabock">✓</span>' : s === 'paborjat' ? '<span class="luckaprick"></span>' : ''}
      </button>`;
    })
    .join('');
  const rad =
    oppna === 0
      ? 'Första luckan öppnas 1 december'
      : `${losta} av ${ANTAL_LUCKOR} luckor lösta`;

  rot.innerHTML = `
  <div class="snofall" aria-hidden="true"></div>
  <header class="listhuvud kalenderhuvud">
    <button class="tillbaka" data-gor="start" aria-label="Till start">${lucide(ChevronLeft)}</button>
    <div><div class="fallnr">Julkalender</div><h1 data-gor="kalendertitel">Spår i snön</h1></div>
    <button class="tilltavlan" data-gor="tavla">${lucide(Pin)}<span>Tavlan</span></button>
  </header>
  <p class="kalenderingress">Natten efter julmarknaden låg byns tomte orörlig i snön vid kvarndammen. När hjälpen kom var han borta. En lucka om dagen fram till julafton.</p>
  <p class="kalenderstatus">${rad}</p>
  <section class="kalender">${luckor}</section>`;
}
