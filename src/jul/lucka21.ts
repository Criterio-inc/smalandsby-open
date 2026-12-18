import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma, tid } from '../fall/hjalp.ts';

export const lucka21: Fall = {
  id: 'jul21',
  nr: 21,
  titel: 'Den längsta natten',
  ingress: 'Någon kastade ett brev i brasan.',
  scen: 'bilder/jul21.webp',
  natt: true,
  personer: [bybor.dahl, bybor.holm, bybor.lindqvist],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
        { id: 'posten', namn: 'Posten', ikon: 'post' },
        { id: 'brasan', namn: 'Brasan', ikon: 'brasa' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'termos', namn: 'Termos', ikon: 'termos' },
        { id: 'fackla', namn: 'Fackla', ikon: 'flamma' },
        { id: 'brev', namn: 'Brev', ikon: 'brev' },
      ],
    },
    {
      id: 'tid',
      namn: 'Tid',
      poster: [
        { id: 'gryning', namn: 'Gryning', ikon: 'gryning' },
        { id: 'kvall', namn: 'Kväll', ikon: 'kvall' },
        { id: 'midnatt', namn: 'Midnatt', ikon: 'midnatt' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Den som var i kyrkan kom i gryningen.”', av: 'lindqvist', pastaende: samma(plats('kyrkan'), tid('gryning')) },
    { text: '”Brevet brann vid midnatt.”', av: 'lindqvist', pastaende: samma(foremal('brev'), tid('midnatt')) },
    { text: '”Jag kom i gryningen.”', av: 'lindqvist', pastaende: samma(person('lindqvist'), tid('gryning')) },
    { text: '”Holm kom på kvällen.”', av: 'dahl', pastaende: samma(person('holm'), tid('kvall')) },
    { text: '”Holm var på posten.”', av: 'lindqvist', pastaende: samma(person('holm'), plats('posten')) },
    { text: '”Facklan brann inte i gryningen.”', av: 'dahl', pastaende: inte(foremal('fackla'), tid('gryning')) },
  ],
  brott: foremal('brev'),
  losning: {
    dahl: { plats: 'brasan', foremal: 'brev', tid: 'midnatt' },
    holm: { plats: 'posten', foremal: 'fackla', tid: 'kvall' },
    lindqvist: { plats: 'kyrkan', foremal: 'termos', tid: 'gryning' },
  },
  upplosning:
    'Dahl brände ett brev hon fått i förtroende. Vad det stod vill hon inte säga. Men hon bad hela byn komma till kyrkan på julafton, också Lund.',
  tavla: { lapp: 'Alla till kyrkan på julafton', kopplar: [20] },
};
