import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, person, plats, samma, tid } from '../fall/hjalp.ts';

export const lucka12: Fall = {
  id: 'jul12',
  nr: 12,
  titel: 'Knackningen',
  ingress: 'Någon knackade på prästgården i natt.',
  scen: 'bilder/jul12.webp',
  natt: true,
  personer: [bybor.berglund, bybor.dahl, bybor.nystrom],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'hembygd', namn: 'Hembygdsgården', ikon: 'hembygd' },
        { id: 'prastgarden', namn: 'Prästgården', ikon: 'prastgard' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'psalmbok', namn: 'Psalmbok', ikon: 'psalmbok' },
        { id: 'nycklar', namn: 'Nycklar', ikon: 'nyckel' },
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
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
    { text: '”Jag var ute på kvällen.”', av: 'dahl', pastaende: samma(person('dahl'), tid('kvall')) },
    { text: '”Den som var på hembygdsgården hade en lykta.”', av: 'nystrom', pastaende: samma(plats('hembygd'), foremal('lykta')) },
    { text: '”Den som var i kyrkan var där på kvällen.”', av: 'nystrom', pastaende: samma(plats('kyrkan'), tid('kvall')) },
    { text: '”Berglund hade nycklarna.”', av: 'dahl', pastaende: samma(person('berglund'), foremal('nycklar')) },
    { text: '”Den som var på hembygdsgården var där i gryningen.”', av: 'berglund', pastaende: samma(plats('hembygd'), tid('gryning')) },
  ],
  brott: plats('prastgarden'),
  losning: {
    berglund: { plats: 'prastgarden', foremal: 'nycklar', tid: 'midnatt' },
    dahl: { plats: 'kyrkan', foremal: 'psalmbok', tid: 'kvall' },
    nystrom: { plats: 'hembygd', foremal: 'lykta', tid: 'gryning' },
  },
  upplosning:
    'Berglund knackade för att låna kyrknycklarna till körövningen. Medan han väntade såg han en gestalt i tomteluva gå över bron, mot kvarnen.',
  tavla: { lapp: 'En tomte gick över bron mot kvarnen', kopplar: [5, 10] },
};
