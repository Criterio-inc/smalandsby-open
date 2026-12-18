// Anklagelsen och upplösningen som paneler över spelet
import type { Ord } from '../bocker.ts';
import type { Val } from '../game/anklagelse.ts';
import { skyldig } from '../game/regler.ts';
import type { Fall } from '../game/typer.ts';
import { ikon } from './ikoner.ts';

export function bildram(src: string | undefined, namn: string, klass = 'ram'): string {
  return `<div class="${klass}">${src ? `<img src="${src}" alt="">` : ''}<span class="initial">${namn[0]}</span></div>`;
}

export function ritaAnklagelse(fall: Fall, val: Partial<Val>, svar?: string): string {
  const valt = (axel: string, id: string) => ((val as Record<string, string>)[axel] === id ? ' valt' : '');
  const personer = fall.personer
    .map((p) => `<button class="val person-val${valt('person', p.id)}" data-axel="person" data-id="${p.id}">${bildram(p.portratt, p.namn, 'miniram')}<span>${p.namn}</span></button>`)
    .join('');
  const kategorier = fall.kategorier
    .map(
      (k) => `<div class="valrad"><h3>${k.id === 'plats' ? 'Var' : k.id === 'foremal' ? 'Med vad' : 'När'}</h3><div class="valknappar">${k.poster
        .map((p) => `<button class="val${valt(k.id, p.id)}" data-axel="${k.id}" data-id="${p.id}">${ikon(p.ikon)}<span>${p.namn}</span></button>`)
        .join('')}</div></div>`,
    )
    .join('');
  const komplett = !!val.person && fall.kategorier.every((k) => !!val[k.id]);
  return `<div class="slöja" data-gor="stang"></div>
  <section class="panel" role="dialog" aria-label="Peka ut den skyldige">
    <h2>Vem gjorde det?</h2>
    <div class="valrad"><h3>Vem</h3><div class="valknappar">${personer}</div></div>
    ${kategorier}
    <p class="svar" aria-live="polite">${svar ?? ''}</p>
    <div class="panelknappar">
      <button class="avbryt" data-gor="stang">Tillbaka</button>
      <button class="prova" data-gor="peka" ${komplett ? '' : 'disabled'}>Peka ut</button>
    </div>
  </section>`;
}

export function ritaUpplosning(fall: Fall, harNasta: boolean, ord: Ord): string {
  const s = fall.personer.find((p) => p.id === skyldig(fall, fall.losning))!;
  return `<div class="slöja"></div>
  <section class="panel upplosning" role="dialog" aria-label="Fallet är löst">
    <div class="fallnr">${ord.fall} ${fall.nr} löst</div>
    ${bildram(s.portratt, s.namn, 'ram stor')}
    <h2>Det var ${s.namn}</h2>
    <p>${fall.upplosning}</p>
    ${fall.tavla ? `<button class="nylapp" data-gor="tavla"><span class="nylappnal"></span><span><b>Ny lapp på tavlan</b>${fall.tavla.lapp}</span></button>` : ''}
    <div class="panelknappar">
      <button class="avbryt" data-gor="igen">Spela igen</button>
      ${fall.final ? '<button class="prova" data-gor="slut">Läs slutet</button>' : harNasta ? `<button class="prova" data-gor="nasta">${ord.nasta}</button>` : `<button class="prova" data-gor="lista">Till ${ord.tillbaka.toLowerCase()}</button>`}
    </div>
  </section>`;
}

export function ritaLognare(): string {
  return `<div class="slöja" data-gor="forstatt"></div>
  <section class="panel lognarpanel" role="dialog" aria-label="Någon ljuger">
    <div class="fallnr">Nytt i det här fallet</div>
    <h2>Den skyldige ljuger</h2>
    <p>Allt som den skyldige säger är osant. Alla andra talar sanning, och ledtrådar utan namn är fakta som alltid stämmer.</p>
    <p class="rad-tips">Pröva en misstänkt i taget: om just den personen ljuger, går resten ihop då?</p>
    <div class="panelknappar"><button class="prova" data-gor="forstatt">Jag förstår</button></div>
  </section>`;
}

// Vad som avgör vem som är skyldig, t.ex. "Brottsplats: Kvarnen"
export function brottText(fall: Fall): string {
  const b = fall.brott;
  if ('person' in b) return '';
  const post = fall.kategorier.find((k) => k.id === b.kat)!.poster.find((p) => p.id === b.post)!;
  return b.kat === 'plats' ? `Brottsplats: ${post.namn}` : `Den skyldige hade: ${post.namn}`;
}

export function ritaRegler(fall: Fall): string {
  const kat = fall.kategorier.map((k) => k.namn.toLowerCase());
  const katLista = kat.length > 2 ? `${kat.slice(0, -1).join(', ')} och ${kat.at(-1)}` : kat.join(' och ');
  return `<div class="slöja" data-gor="stang-regler"></div>
  <section class="panel reglerpanel" role="dialog" aria-label="Så fungerar ett fall">
    <div class="fallnr">Så fungerar ett fall</div>
    <h2>Var sak har sin plats</h2>
    <ul class="regler">
      <li>Varje misstänkt var på exakt en plats och hade exakt ett föremål${kat.includes('tid') ? ', och var ute vid exakt en tid' : ''}.</li>
      <li>Ingen delar: två personer var aldrig på samma plats, och varje ${kat.includes('föremål') ? 'föremål' : 'sak'} hörde till precis en person.</li>
      <li>Därför ska varje rad och varje kolumn i ett block till slut ha <b>exakt en bock</b>. Resten blir kryss.</li>
      <li>Blocket längst ner kopplar ihop ${katLista} med varandra, för ledtrådar som inte nämner någon person.</li>
      <li><b>${brottText(fall)}</b>. Den som hör ihop med det är skyldig.</li>
      <li>Allt går att lista ut utan att gissa. Kör du fast visar Tips nästa steg och förklarar varför.</li>
    </ul>
    <div class="panelknappar"><button class="prova" data-gor="stang-regler">Jag förstår</button></div>
  </section>`;
}
