// Anslagstavlan: en lapp per löst fall, med röda trådar mellan fall som hänger ihop
import { ChevronLeft, createElement } from 'lucide';
import { skyldig } from '../game/regler.ts';
import type { Ord } from '../bocker.ts';
import type { Fall } from '../game/typer.ts';

const lucide = (n: Parameters<typeof createElement>[0]) => createElement(n, { 'stroke-width': 1.7 }).outerHTML;

// Lätt lutning per lapp, samma varje gång
const lutning = (nr: number) => [-2.5, 1.8, -1.2, 2.6, -0.6, 1.1, -2, 0.7][nr % 8];

export function ritaTavla(rot: HTMLElement, fall: Fall[], lost: (f: Fall) => boolean, ord: Ord): void {
  const antalLosta = fall.filter(lost).length;
  const lappar = fall
    .map((f) => {
      if (!lost(f)) {
        return `<div class="lapp tom" data-nr="${f.nr}" style="--rot:${lutning(f.nr)}deg"><span class="nal"></span><div class="frageteckenbild">?</div><div class="lappnr">${ord.fall} ${f.nr}</div></div>`;
      }
      const s = f.personer.find((p) => p.id === skyldig(f, f.losning))!;
      return `<div class="lapp" data-nr="${f.nr}" data-kopplar="${(f.tavla?.kopplar ?? []).join(',')}" style="--rot:${lutning(f.nr)}deg">
        <span class="nal"></span>
        <div class="polaroid">${s.portratt ? `<img src="${s.portratt}" alt="">` : `<span class="initial">${s.namn[0]}</span>`}</div>
        <div class="lappnr">${ord.fall} ${f.nr} · ${s.namn}</div>
        <p>${f.tavla?.lapp ?? f.titel}</p>
      </div>`;
    })
    .join('');

  rot.innerHTML = `
  <header class="listhuvud">
    <button class="tillbaka" data-gor="lista" aria-label="Tillbaka">${lucide(ChevronLeft)}</button>
    <div><div class="fallnr">${antalLosta} av ${fall.length} ${ord.fall === 'Lucka' ? 'luckor' : 'fall'} lösta</div><h1>${ord.tavla}</h1></div>
  </header>
  <section class="tavla">
    <svg class="tradar" aria-hidden="true"></svg>
    ${ritaMitten(fall, lost, ord)}
    <div class="lappar">${lappar}</div>
  </section>
  <p class="fler">Varje löst fall sätter upp en ny lapp.</p>`;
}

// Mittlappen: en fråga tills sista fallet är löst, sedan svaret
function ritaMitten(fall: Fall[], lost: (f: Fall) => boolean, ord: Ord): string {
  const final = fall.find((f) => f.final);
  if (!final || !lost(final)) {
    return `<div class="lapp mitten" data-nr="0" style="--rot:-1deg"><span class="nal"></span><div class="frageteckenbild stor">?</div><p>${ord.fraga}</p></div>`;
  }
  const s = final.personer.find((p) => p.id === skyldig(final, final.losning))!;
  return `<div class="lapp mitten avslojad" data-nr="0" style="--rot:-1deg"><span class="nal"></span>
    <div class="polaroid">${s.portratt ? `<img src="${s.portratt}" alt="">` : `<span class="initial">${s.namn[0]}</span>`}</div>
    <div class="lappnr">Bakom allt</div><p>${ord.svar(s.namn)}</p></div>`;
}

// Ritar trådarna efter att lapparna fått sina platser
export function dragTradar(rot: HTMLElement): void {
  const tavla = rot.querySelector<HTMLElement>('.tavla');
  const svg = rot.querySelector<SVGSVGElement>('.tradar');
  if (!tavla || !svg) return;
  const bas = tavla.getBoundingClientRect();
  svg.setAttribute('viewBox', `0 0 ${bas.width} ${bas.height}`);
  const nal = (nr: string) => {
    const el = tavla.querySelector(`.lapp[data-nr="${nr}"]:not(.tom) .nal`);
    if (!el) return undefined;
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2 - bas.left, y: r.top + r.height / 2 - bas.top };
  };
  const vagar: string[] = [];
  for (const lapp of tavla.querySelectorAll<HTMLElement>('.lapp[data-kopplar]')) {
    const fran = nal(lapp.dataset.nr!);
    const till = lapp.dataset.kopplar ? lapp.dataset.kopplar.split(',') : ['0'];
    for (const t of till) {
      const mal = nal(t);
      if (!fran || !mal) continue;
      // Tråden hänger lite, som ett snöre mellan två nålar
      const mx = (fran.x + mal.x) / 2;
      const my = (fran.y + mal.y) / 2 + Math.min(40, Math.hypot(fran.x - mal.x, fran.y - mal.y) * 0.12);
      vagar.push(`<path d="M${fran.x} ${fran.y} Q${mx} ${my} ${mal.x} ${mal.y}"/>`);
    }
  }
  svg.innerHTML = `<g fill="none" stroke="#b3392f" stroke-width="2.2" stroke-linecap="round" opacity=".85">${vagar.join('')}</g>`;
}
