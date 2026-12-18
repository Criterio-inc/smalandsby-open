// Startskärmen med instruktioner och listan över fallen
import { Check, ChevronLeft, ChevronRight, FileText, Lightbulb, Lock, Pin, Puzzle, Search, Snowflake, VenetianMask, createElement } from 'lucide';
import type { Fall } from '../game/typer.ts';
import { bildUrl } from './ikoner.ts';

const lucide = (n: Parameters<typeof createElement>[0]) => createElement(n, { 'stroke-width': 1.7 }).outerHTML;

export type Status = 'nytt' | 'paborjat' | 'lost' | 'last';

export function ritaStart(rot: HTMLElement, opts: { visaHjalp: boolean; fortsatt?: Fall; nagotLost: boolean }): void {
  const knapptext = opts.fortsatt
    ? opts.nagotLost || opts.fortsatt.nr > 1
      ? `Fortsätt med fall ${opts.fortsatt.nr}`
      : 'Börja med fall 1'
    : 'Alla fall är lösta';
  rot.innerHTML = `
  <div class="scen startscen" style="--scen:url('${bildUrl('bilder/start-scen.webp')}')">
    <div class="scenbild" aria-hidden="true"></div>
  </div>
  <section class="start">
    <div class="fallnr">En mysdeckare</div>
    <h1 class="speltitel">Smålandsby</h1>
    <p class="ramtext">Du flyttade hit för lugnet. Men i Smålandsby händer det saker om nätterna, och byborna har börjat knacka på din dörr.</p>

    <details class="hjalp" ${opts.visaHjalp ? 'open' : ''}>
      <summary>Så spelar du</summary>
      <ol class="steg">
        <li><span class="stegbild">${lucide(Puzzle)}</span><p><b>Var sak har sin plats.</b> Varje misstänkt var på exakt en plats och hade exakt ett föremål. Ingen delar plats och ingen delar föremål.</p></li>
        <li><span class="stegbild">${lucide(FileText)}</span><p><b>Läs ledtrådarna.</b> Bläddra mellan dem med pilarna under rutnätet.</p></li>
        <li><span class="stegbild"><span class="minicell kryss"></span></span><p><b>Tryck en gång</b> för ett kryss: de här två hör inte ihop.</p></li>
        <li><span class="stegbild"><span class="minicell bock"></span></span><p><b>Tryck två gånger</b> för en bock: de hör ihop. Bocken kryssar resten av raden och kolumnen åt dig.</p></li>
        <li><span class="stegbild">${lucide(Search)}</span><p><b>Peka ut den skyldige.</b> Varje fall säger vad som avgör, till exempel brottsplatsen. Fel svar kostar inget.</p></li>
        <li><span class="stegbild">${lucide(VenetianMask)}</span><p><b>Ibland ljuger någon.</b> Då står det i fallet, och allt den skyldige säger är osant.</p></li>
        <li><span class="stegbild">${lucide(Lightbulb)}</span><p><b>Ingenting behöver gissas.</b> Kör du fast visar Tips nästa steg och förklarar varför.</p></li>
      </ol>
    </details>

    <button class="julkort" data-gor="jul">
      <span class="julflinga">${lucide(Snowflake)}</span>
      <span><b>Spår i snön</b><span>Julkalender · en lucka om dagen 1–24 december</span></span>
      ${lucide(ChevronRight)}
    </button>

    <div class="startknappar">
      <button class="prova" data-gor="fortsatt" ${opts.fortsatt ? '' : 'disabled'}><span>${knapptext}</span>${lucide(ChevronRight)}</button>
      <button class="avbryt" data-gor="lista">Alla fall</button>
      <button class="avbryt" data-gor="tavla">Anslagstavlan</button>
    </div>
  </section>
  <div class="blad" aria-hidden="true"></div>`;
}

export function ritaLista(rot: HTMLElement, fall: Fall[], status: (f: Fall) => Status): void {
  const rader = fall
    .map((f) => {
      const s = status(f);
      const markor: Record<Status, string> = {
        lost: `<span class="markor lost">${lucide(Check)}Löst</span>`,
        paborjat: '<span class="markor paborjat">Påbörjat</span>',
        nytt: '<span class="markor nytt">Nytt</span>',
        last: `<span class="markor last">${lucide(Lock)}</span>`,
      };
      return `<li><button class="fallrad ${s}" data-gor="oppna" data-nr="${f.nr}" ${s === 'last' ? 'disabled' : ''}>
        <span class="fallsiffra">${f.nr}</span>
        <span class="falltext"><b>${s === 'last' ? 'Låst fall' : f.titel}</b><span>${s === 'last' ? 'Lös fallet innan för att öppna det' : f.ingress}</span></span>
        ${markor[s]}
      </button></li>`;
    })
    .join('');
  rot.innerHTML = `
  <header class="listhuvud">
    <button class="tillbaka" data-gor="start" aria-label="Till start">${lucide(ChevronLeft)}</button>
    <div><div class="fallnr">Smålandsby</div><h1>Fallen</h1></div>
    <button class="tilltavlan" data-gor="tavla">${lucide(Pin)}<span>Tavlan</span></button>
  </header>
  <ol class="fallista">${rader}</ol>
  <p class="fler">Fler fall kommer.</p>
  <div class="blad" aria-hidden="true"></div>`;
}
