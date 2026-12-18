import '@fontsource-variable/fraunces';
import '@fontsource/nunito/500.css';
import '@fontsource/nunito/700.css';
import './ui/stil.css';
import { bocker, type Bok } from './bocker.ts';
import { aterkoppling, prova, type Val } from './game/anklagelse.ts';
import { satt, tryck, type Anteckningar } from './game/anteckningar.ts';
import { forklara } from './game/forklara.ts';
import { oppnaLuckor } from './game/kalender.ts';
import { allaLosningar } from './game/losare.ts';
import type { Fall } from './game/typer.ts';
import { ritaKalender } from './ui/kalender.ts';
import { flagga, las, raderaFlagga, satFlagga, spara } from './ui/spara.ts';
import { ritaLista, ritaStart, type Status } from './ui/start.ts';
import { ritaSlut } from './ui/slut.ts';
import { dragTradar, ritaTavla } from './ui/tavla.ts';
import { rita, type VyLage } from './ui/vy.ts';

const rot = document.getElementById('app')!;
// I utvecklingsläget och med ?alla är alla fall och luckor öppna, så att de kan provas i valfri ordning
const allaOppna = import.meta.env.DEV || new URLSearchParams(location.search).has('alla');

let bok: Bok = bocker.by;
let skarm: 'start' | 'lista' | 'kalender' | 'fall' | 'tavla' | 'slut' = 'start';
let fall = bok.fall[0];
let historik: Anteckningar[] = [];
let lage: VyLage = nyttLage();
let titeltryck: number[] = [];

function nyttLage(): VyLage {
  const s = las(fall.id);
  return {
    anteckningar: s?.anteckningar ?? {},
    ledtrad: s?.ledtrad ?? 0,
    lost: s?.lost ?? false,
    nya: new Set(),
    kanAngra: false,
    panel: 'ingen',
    val: {},
  };
}

// Julens luckor öppnas på sitt datum. Fem tryck på kalenderns rubrik öppnar alla (för prov och granskning).
const julOppna = () => (allaOppna || flagga('jul-alla') ? 24 : oppnaLuckor(new Date()));

function statusI(b: Bok, f: Fall): Status {
  const s = las(f.id);
  if (s?.lost) return 'lost';
  if (b.id === 'jul') {
    if (f.nr > julOppna()) return 'last';
  } else {
    const forra = b.fall[b.fall.indexOf(f) - 1];
    if (forra && !allaOppna && !las(forra.id)?.lost) return 'last';
  }
  return s && Object.keys(s.anteckningar).length ? 'paborjat' : 'nytt';
}
const status = (f: Fall) => statusI(bok, f);

function oppna(f: Fall) {
  if (status(f) === 'last') return;
  fall = f;
  historik = [];
  lage = nyttLage();
  skarm = 'fall';
  if (!flagga('sett-regler')) lage.panel = 'regler';
  else if (f.lognare && !flagga('sett-lognare')) lage.panel = 'lognare';
  window.scrollTo(0, 0);
}

function nastaFall(): Fall | undefined {
  const n = bok.fall[bok.fall.indexOf(fall) + 1];
  return n && status(n) !== 'last' ? n : undefined;
}

function uppdatera() {
  rot.classList.remove('stort-fall');
  rot.classList.toggle('jul', bok.id === 'jul' && skarm !== 'start');
  if (skarm === 'start') {
    const by = bocker.by.fall;
    ritaStart(rot, {
      visaHjalp: !flagga('sett-hjalp'),
      fortsatt: by.find((f) => statusI(bocker.by, f) !== 'lost'),
      nagotLost: by.some((f) => statusI(bocker.by, f) === 'lost'),
    });
    return;
  }
  if (skarm === 'lista') return ritaLista(rot, bok.fall, status);
  if (skarm === 'kalender') return ritaKalender(rot, bok.fall, status, julOppna());
  if (skarm === 'slut') return ritaSlut(rot, bok);
  if (skarm === 'tavla') {
    ritaTavla(rot, bok.fall, (f) => status(f) === 'lost', bok.ord);
    requestAnimationFrame(() => dragTradar(rot));
    return;
  }
  lage.kanAngra = historik.length > 0;
  rita(rot, fall, lage, nastaFall() !== undefined, bok.ord);
  lage.nya = new Set();
  spara(fall.id, { anteckningar: lage.anteckningar, ledtrad: lage.ledtrad, lost: lage.lost });
}

function andra(nya: Anteckningar) {
  historik.push(lage.anteckningar);
  if (historik.length > 200) historik.shift();
  lage.nya = new Set(Object.keys(nya).filter((n) => nya[n].auto && !lage.anteckningar[n]));
  lage.anteckningar = nya;
  lage.tips = undefined;
  lage.tipsInfo = undefined;
}

function tillLista() {
  satFlagga('sett-hjalp');
  skarm = bok.id === 'jul' ? 'kalender' : 'lista';
  window.scrollTo(0, 0);
}

const handlingar: Record<string, (el: HTMLElement) => void> = {
  fortsatt: () => {
    satFlagga('sett-hjalp');
    bok = bocker.by;
    const f = bok.fall.find((f) => status(f) !== 'lost');
    if (f) oppna(f);
  },
  start: () => (skarm = 'start'),
  lista: () => {
    if (skarm === 'start') bok = bocker.by;
    tillLista();
  },
  jul: () => {
    bok = bocker.jul;
    tillLista();
  },
  kalendertitel: () => {
    const nu = Date.now();
    titeltryck = [...titeltryck.filter((t) => nu - t < 3000), nu];
    if (titeltryck.length < 5) return;
    titeltryck = [];
    if (flagga('jul-alla')) raderaFlagga('jul-alla');
    else satFlagga('jul-alla');
  },
  slut: () => {
    skarm = 'slut';
    window.scrollTo(0, 0);
  },
  tavla: () => {
    skarm = 'tavla';
    window.scrollTo(0, 0);
  },
  oppna: (el) => oppna(bok.fall.find((f) => f.nr === Number(el.dataset.nr))!),
  nasta: () => {
    const n = nastaFall();
    if (n) oppna(n);
  },
  angra: () => {
    const forra = historik.pop();
    if (forra) lage.anteckningar = forra;
    lage.tips = undefined;
    lage.tipsInfo = undefined;
  },
  tips: () => {
    const t = forklara(fall, lage.anteckningar);
    lage.tipsInfo = t;
    lage.tips = 'nyckel' in t ? t.nyckel : undefined;
  },
  fyll: () => {
    const t = lage.tipsInfo;
    if (!t || !('nyckel' in t) || !t.nyckel) return;
    const varde = t.typ === 'steg' ? t.varde : t.typ === 'fel' ? 'tom' : 'bock';
    andra(satt(fall, lage.anteckningar, t.nyckel, varde));
  },
  stangtips: () => {
    lage.tipsInfo = undefined;
    lage.tips = undefined;
  },
  regler: () => {
    lage.panel = 'regler';
  },
  'stang-regler': () => {
    satFlagga('sett-regler');
    lage.panel = fall.lognare && !flagga('sett-lognare') ? 'lognare' : 'ingen';
  },
  anklaga: () => {
    lage.panel = 'anklaga';
    lage.tipsInfo = undefined;
    lage.svar = undefined;
    lage.meddelande = undefined;
    lage.tips = undefined;
  },
  stang: () => {
    lage.panel = 'ingen';
  },
  forstatt: () => {
    satFlagga('sett-lognare');
    lage.panel = 'ingen';
  },
  'visa-lognare': () => {
    lage.panel = 'lognare';
  },
  peka: () => {
    const svar = prova(fall, lage.val as Val);
    if (svar.ratt) {
      lage.lost = true;
      lage.panel = 'lost';
    } else lage.svar = aterkoppling(svar);
  },
  igen: () => {
    historik = [];
    lage = { ...nyttLage(), anteckningar: {}, ledtrad: 0, lost: false };
  },
};

rot.addEventListener('click', (e) => {
  const el = e.target as HTMLElement;
  const cell = el.closest<HTMLElement>('td[data-n]');
  const val = el.closest<HTMLElement>('button[data-axel]');
  const bladdra = el.closest<HTMLButtonElement>('button.bladdra');
  const gor = el.closest<HTMLElement>('[data-gor]');

  if (cell) andra(tryck(fall, lage.anteckningar, cell.dataset.n!));
  else if (val) {
    lage.val = { ...lage.val, [val.dataset.axel!]: val.dataset.id };
    lage.svar = undefined;
  } else if (bladdra) lage.ledtrad = Math.max(0, Math.min(fall.ledtradar.length - 1, lage.ledtrad + Number(bladdra.dataset.steg)));
  else if (gor && !(gor as HTMLButtonElement).disabled) handlingar[gor.dataset.gor!]?.(gor);
  else return;
  uppdatera();
});

// Bilder som saknas tas bort så att initialen syns (inline onerror stoppas av sajtens CSP)
rot.addEventListener('error', (e) => (e.target as HTMLElement).tagName === 'IMG' && (e.target as HTMLElement).remove(), true);

window.addEventListener('resize', () => skarm === 'tavla' && dragTradar(rot));

uppdatera();

// Debugkrokar för verifiering i förhandsvisningen
if (import.meta.env.DEV) {
  Object.assign(window, {
    spel: {
      fall: () => fall,
      state: () => ({ bok: bok.id, skarm, fall: fall.id, ledtrad: lage.ledtrad, lost: lage.lost, panel: lage.panel, rutor: Object.keys(lage.anteckningar).length }),
      tryck: (n: string) => (andra(tryck(fall, lage.anteckningar, n)), uppdatera()),
      anteckningar: () => lage.anteckningar,
      by: () => ((bok = bocker.by), (skarm = 'lista'), uppdatera()),
      jul: () => ((bok = bocker.jul), (skarm = 'kalender'), uppdatera()),
      byt: (nr: number) => (oppna(bok.fall.find((f) => f.nr === nr) ?? fall), uppdatera()),
      start: () => ((skarm = 'start'), uppdatera()),
      lista: () => (tillLista(), uppdatera()),
      tavla: () => ((skarm = 'tavla'), uppdatera()),
      slut: () => ((skarm = 'slut'), uppdatera()),
      losAlla: (n: number) => bok.fall.slice(0, n).forEach((f) => localStorage.setItem(`smalandsby:fall:${f.id}`, JSON.stringify({ anteckningar: {}, ledtrad: 0, lost: true }))),
      nollstall: () => (handlingar.igen(rot), uppdatera()),
      losningar: () => allaLosningar(fall).length,
    },
  });
}
