import { ChevronLeft, ChevronRight, CircleHelp, FileText, LayoutList, Lightbulb, Search, Undo2, VenetianMask, X, createElement } from 'lucide';
import type { Ord } from '../bocker.ts';
import type { Val } from '../game/anklagelse.ts';
import type { Forklaring } from '../game/forklara.ts';
import type { Fall } from '../game/typer.ts';
import { bildUrl } from './ikoner.ts';
import { bildram, brottText, ritaAnklagelse, ritaLognare, ritaRegler, ritaUpplosning } from './paneler.ts';
import { ritaRutnat, type RutnatLage } from './rutnat.ts';

export interface VyLage extends RutnatLage {
  ledtrad: number;
  kanAngra: boolean;
  meddelande?: string;
  panel: 'ingen' | 'anklaga' | 'lost' | 'lognare' | 'regler';
  tipsInfo?: Forklaring;
  val: Partial<Val>;
  svar?: string;
  lost: boolean;
}

const lucide = (n: Parameters<typeof createElement>[0]) => createElement(n, { 'stroke-width': 1.7 }).outerHTML;

export function rita(rot: HTMLElement, fall: Fall, lage: VyLage, harNasta: boolean, ord: Ord): void {
  const l = fall.ledtradar[lage.ledtrad];
  const personer = fall.personer
    .map((p) => `<figure class="person">${bildram(p.portratt, p.namn)}<figcaption><b>${p.namn}</b><span>${p.roll}</span></figcaption></figure>`)
    .join('');
  const panel =
    lage.panel === 'anklaga'
      ? ritaAnklagelse(fall, lage.val, lage.svar)
      : lage.panel === 'lost'
        ? ritaUpplosning(fall, harNasta, ord)
        : lage.panel === 'lognare'
          ? ritaLognare()
          : lage.panel === 'regler'
            ? ritaRegler(fall)
            : '';
  const talare = l.av ? fall.personer.find((p) => p.id === l.av) : undefined;
  rot.classList.toggle('stort-fall', fall.personer.length > 3 || fall.kategorier.length > 2);

  rot.innerHTML = `
  <div class="scen${fall.natt ? ' natt' : ''}"${fall.scen ? ` style="--scen:url('${bildUrl(fall.scen)}')"` : ''}>
    <div class="scenbild" aria-hidden="true"></div>
    <button class="tillfallen" data-gor="lista">${lucide(LayoutList)}<span>${ord.tillbaka}</span></button>
    <header class="fallrubrik">
      <div class="fallnr">${ord.fall} ${fall.nr}${lage.lost ? ' · löst' : ''}${fall.lognare ? `<button class="lognarmarke" data-gor="visa-lognare">${lucide(VenetianMask)}<span>Någon ljuger</span></button>` : ''}</div>
      <h1>${fall.titel}</h1>
      <p class="ingress">${fall.ingress}</p>
    </header>
    <button class="brottsrad" data-gor="regler">${lucide(Search)}<span>${brottText(fall)}</span></button>
  </div>
  <section class="personer">${personer}</section>
  <section class="anteckningar">
    <div class="anteckningshuvud">
      <h2>Dina anteckningar</h2>
      <button class="regelknapp" data-gor="regler" aria-label="Så fungerar ett fall">${lucide(CircleHelp)}</button>
      <button class="angra" data-gor="angra" aria-label="Ångra" ${lage.kanAngra ? '' : 'disabled'}>${lucide(Undo2)}</button>
    </div>
    ${ritaRutnat(fall, lage)}
  </section>
  <div class="botten">
  ${lage.tipsInfo ? ritaTipskort(lage.tipsInfo) : `<section class="ledtrad">
    <button class="bladdra" data-steg="-1" aria-label="Föregående ledtråd" ${lage.ledtrad === 0 ? 'disabled' : ''}>${lucide(ChevronLeft)}</button>
    <div class="ledtradkort">
      ${talare ? bildram(talare.portratt, talare.namn, 'miniram talare') : `<span class="dokikon">${lucide(FileText)}</span>`}
      <div>
        <div class="ledtradnr">${talare ? `${lage.ledtrad + 1} av ${fall.ledtradar.length} · <span class="talarnamn">${talare.namn} säger</span>` : `Ledtråd ${lage.ledtrad + 1} av ${fall.ledtradar.length}`}</div>
        <p>${l.text}</p>
      </div>
    </div>
    <button class="bladdra" data-steg="1" aria-label="Nästa ledtråd" ${lage.ledtrad === fall.ledtradar.length - 1 ? 'disabled' : ''}>${lucide(ChevronRight)}</button>
  </section>`}
  <nav class="knappar">
    <button class="tips" data-gor="tips">${lucide(Lightbulb)}<span>Tips</span></button>
    <button class="prova" data-gor="anklaga"><span>Pröva lösningen</span>${lucide(ChevronRight)}</button>
  </nav>
  </div>
  ${lage.meddelande ? `<div class="meddelande" role="status">${lage.meddelande}</div>` : ''}
  <div class="blad" aria-hidden="true"></div>
  ${panel}`;
}

function ritaTipskort(t: Forklaring): string {
  const knapp =
    t.typ === 'steg' || t.typ === 'fast'
      ? '<button class="fyllknapp" data-gor="fyll">Fyll i åt mig</button>'
      : t.typ === 'fel'
        ? '<button class="fyllknapp" data-gor="fyll">Töm rutan</button>'
        : '<button class="fyllknapp" data-gor="anklaga">Pröva lösningen</button>';
  return `<section class="tipskort" role="status">
    <span class="tipsikon">${lucide(Lightbulb)}</span>
    <div class="tipstext"><div class="ledtradnr">Så kan du tänka</div><p>${t.forklaring}</p>
      <div class="tipsknappar">${knapp}<button class="tipsstang" data-gor="stangtips">${lucide(X)}<span>Stäng</span></button></div>
    </div>
  </section>`;
}
