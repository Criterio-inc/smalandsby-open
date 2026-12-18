// Slutskärmen efter sista fallet
import type { Bok } from '../bocker.ts';
import { bildUrl } from './ikoner.ts';

export function ritaSlut(rot: HTMLElement, bok: Bok): void {
  const slut = bok.slut;
  rot.innerHTML = `
  <div class="scen startscen" style="--scen:url('${bildUrl(bok.slutbild)}')">
    <div class="scenbild" aria-hidden="true"></div>
  </div>
  <section class="start slutet">
    <div class="fallnr">Alla ${bok.ord.fall === 'Lucka' ? 'luckor' : 'fall'} lösta</div>
    <h1 class="speltitel">${slut.titel}</h1>
    ${slut.text.map((t) => `<p class="ramtext">${t}</p>`).join('')}
    ${slut.halsning ? `<div class="halsning">${slut.halsning}</div>` : ''}
    <div class="startknappar">
      <button class="prova" data-gor="tavla"><span>Till ${bok.ord.tavla === 'Anslagstavlan' ? 'anslagstavlan' : 'tavlan'}</span></button>
      <button class="avbryt" data-gor="start">Till början</button>
    </div>
  </section>
  <div class="blad" aria-hidden="true"></div>`;
}
