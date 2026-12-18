import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';

export const fall04: Fall = {
  id: 'paketet',
  nr: 4,
  titel: 'Paketet utan avsändare',
  ingress: 'Någon har sprättat upp Nyströms paket.',
  scen: 'bilder/fall04-scen.webp',
  personer: [bybor.holm, bybor.ek, bybor.berglund, bybor.lindqvist],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'posten', namn: 'Posten', ikon: 'post' },
        { id: 'biblioteket', namn: 'Biblioteket', ikon: 'bibliotek' },
        { id: 'torget', namn: 'Torget', ikon: 'torg' },
        { id: 'stationen', namn: 'Stationen', ikon: 'station' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'brevkniv', namn: 'Brevkniv', ikon: 'kniv' },
        { id: 'kikare', namn: 'Kikare', ikon: 'kikare' },
        { id: 'termos', namn: 'Termos', ikon: 'termos' },
        { id: 'handskar', namn: 'Handskar', ikon: 'handskar' },
      ],
    },
  ],
  ledtradar: [
    {
      text: 'Den som hade termosen väntade på morgontåget.',
      pastaende: { typ: 'samma', a: { kat: 'foremal', post: 'termos' }, b: { kat: 'plats', post: 'stationen' } },
    },
    {
      text: 'Holm säger att hon inte lämnade stationen förrän tåget hade kommit.',
      av: 'holm',
      pastaende: { typ: 'samma', a: { person: 'holm' }, b: { kat: 'plats', post: 'stationen' } },
    },
    {
      text: 'Ek tittade på fåglar i kikaren hela förmiddagen.',
      pastaende: { typ: 'samma', a: { person: 'ek' }, b: { kat: 'foremal', post: 'kikare' } },
    },
    {
      text: 'Lindqvist har inte satt sin fot på posten sedan grälet i våras.',
      pastaende: { typ: 'inte', a: { person: 'lindqvist' }, b: { kat: 'plats', post: 'posten' } },
    },
    {
      text: 'Ett par handskar låg kvar på en hylla i biblioteket.',
      pastaende: { typ: 'samma', a: { kat: 'foremal', post: 'handskar' }, b: { kat: 'plats', post: 'biblioteket' } },
    },
    {
      text: 'Ek var inte på posten.',
      pastaende: { typ: 'inte', a: { person: 'ek' }, b: { kat: 'plats', post: 'posten' } },
    },
  ],
  brott: { kat: 'foremal', post: 'brevkniv' },
  losning: {
    holm: { plats: 'stationen', foremal: 'termos' },
    ek: { plats: 'torget', foremal: 'kikare' },
    berglund: { plats: 'posten', foremal: 'brevkniv' },
    lindqvist: { plats: 'biblioteket', foremal: 'handskar' },
  },
  upplosning:
    'Berglund kunde inte låta bli. I paketet från antikvariatet i Växjö låg en gammal karta över ån, med ett kryss en bit nedanför kvarnen. Vad vill Nyström med den?',
  tavla: { lapp: 'Nyström har köpt en karta över ån', kopplar: [3] },
};
