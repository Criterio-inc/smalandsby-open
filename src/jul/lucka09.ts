import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma, tid } from '../fall/hjalp.ts';

export const lucka09: Fall = {
  id: 'jul09',
  nr: 9,
  titel: 'Stjärnan i granen',
  ingress: 'Någon har bytt stjärnan i julgranen.',
  scen: 'bilder/jul09.webp',
  personer: [bybor.ek, bybor.nystrom, bybor.berglund],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
        { id: 'hembygd', namn: 'Hembygdsgården', ikon: 'hembygd' },
        { id: 'biblioteket', namn: 'Biblioteket', ikon: 'bibliotek' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'stege', namn: 'Stege', ikon: 'stege' },
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
        { id: 'halmstjarna', namn: 'Halmstjärna', ikon: 'halmstjarna' },
      ],
    },
    {
      id: 'tid',
      namn: 'Tid',
      poster: [
        { id: 'morgon', namn: 'Morgon', ikon: 'morgon' },
        { id: 'eftermiddag', namn: 'Eftermiddag', ikon: 'eftermiddag' },
        { id: 'kvall', namn: 'Kväll', ikon: 'kvall' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Den med lyktan kom tidigt på morgonen.”', av: 'ek', pastaende: samma(foremal('lykta'), tid('morgon')) },
    { text: '”Den som var i biblioteket kom på kvällen.”', av: 'ek', pastaende: samma(plats('biblioteket'), tid('kvall')) },
    { text: '”Berglund var inte på hembygdsgården.”', av: 'nystrom', pastaende: inte(person('berglund'), plats('hembygd')) },
    { text: '”Nyström var i kyrkan.”', av: 'berglund', pastaende: samma(person('nystrom'), plats('kyrkan')) },
    { text: '”Ek hade en halmstjärna i händerna.”', av: 'nystrom', pastaende: samma(person('ek'), foremal('halmstjarna')) },
  ],
  brott: plats('hembygd'),
  losning: {
    ek: { plats: 'hembygd', foremal: 'halmstjarna', tid: 'eftermiddag' },
    nystrom: { plats: 'kyrkan', foremal: 'lykta', tid: 'morgon' },
    berglund: { plats: 'biblioteket', foremal: 'stege', tid: 'kvall' },
  },
  upplosning:
    'Ek bytte stjärnan för att den gamla var trasig. Inuti den gamla halmstjärnan satt en hopvikt lapp: ”Tack för hjälpen. V.”',
  tavla: { lapp: 'Någon i byn hjälper Vinberg', kopplar: [3] },
};
