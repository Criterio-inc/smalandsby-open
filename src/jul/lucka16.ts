import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, person, plats, samma, tid } from '../fall/hjalp.ts';

export const lucka16: Fall = {
  id: 'jul16',
  nr: 16,
  titel: 'Pulkan',
  ingress: 'En pulka försvann från backen.',
  scen: 'bilder/jul16.webp',
  personer: [bybor.lindqvist, bybor.ek, bybor.berglund],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'skolan', namn: 'Skolan', ikon: 'skola' },
        { id: 'torget', namn: 'Torget', ikon: 'torg' },
        { id: 'backen', namn: 'Pulkabacken', ikon: 'backe' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'pulka', namn: 'Pulka', ikon: 'pulka' },
        { id: 'kikare', namn: 'Kikare', ikon: 'kikare' },
        { id: 'ved', namn: 'Ved', ikon: 'brasa' },
      ],
    },
    {
      id: 'tid',
      namn: 'Tid',
      poster: [
        { id: 'middag', namn: 'Middag', ikon: 'middag' },
        { id: 'eftermiddag', namn: 'Eftermiddag', ikon: 'eftermiddag' },
        { id: 'kvall', namn: 'Kväll', ikon: 'kvall' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Ek kom vid middagstid.”', av: 'lindqvist', pastaende: samma(person('ek'), tid('middag')) },
    { text: '”Den som var i skolan hade en kikare.”', av: 'ek', pastaende: samma(plats('skolan'), foremal('kikare')) },
    { text: '”Jag var på torget.”', av: 'berglund', pastaende: samma(person('berglund'), plats('torget')) },
    { text: '”Den som var på torget kom på kvällen.”', av: 'lindqvist', pastaende: samma(plats('torget'), tid('kvall')) },
    { text: '”Lindqvist drog en pulka.”', av: 'berglund', pastaende: samma(person('lindqvist'), foremal('pulka')) },
  ],
  brott: foremal('pulka'),
  losning: {
    lindqvist: { plats: 'backen', foremal: 'pulka', tid: 'eftermiddag' },
    ek: { plats: 'skolan', foremal: 'kikare', tid: 'middag' },
    berglund: { plats: 'torget', foremal: 'ved', tid: 'kvall' },
  },
  upplosning:
    'Lindqvist lånade pulkan för att dra ved till kvarnen. Rask hade bett honom, och han frågade inget. Han tyckte bara att det var mycket ved för en person.',
  tavla: { lapp: 'Lindqvist kör ved till kvarnen', kopplar: [15] },
};
