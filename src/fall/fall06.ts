import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma } from './hjalp.ts';

export const fall06: Fall = {
  id: 'kartan',
  nr: 6,
  titel: 'Kartan som försvann',
  ingress: 'Den gamla kartan över ån är stulen.',
  scen: 'bilder/fall06-scen.webp',
  lognare: true,
  personer: [bybor.berglund, bybor.holm, bybor.sjoberg],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'hembygd', namn: 'Hembygdsgården', ikon: 'hembygd' },
        { id: 'bageriet', namn: 'Bageriet', ikon: 'bageri' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'paraply', namn: 'Paraply', ikon: 'paraply' },
        { id: 'termos', namn: 'Termos', ikon: 'termos' },
        { id: 'korg', namn: 'Korg', ikon: 'korg' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Berglund var på hembygdsgården, jag såg honom genom fönstret.”', av: 'holm', pastaende: samma(person('berglund'), plats('hembygd')) },
    { text: '”Holm hade sitt paraply med sig, fast det inte regnade.”', av: 'berglund', pastaende: samma(person('holm'), foremal('paraply')) },
    { text: '”Jag lämnade inte bageriet en enda minut.”', av: 'sjoberg', pastaende: samma(person('sjoberg'), plats('bageriet')) },
    { text: '”Den som hade termosen var inte i kyrkan.”', av: 'holm', pastaende: inte(foremal('termos'), plats('kyrkan')) },
    { text: 'Korgen luktade nybakat hela dagen.', pastaende: samma(foremal('korg'), plats('bageriet')) },
  ],
  brott: plats('hembygd'),
  losning: {
    berglund: { plats: 'kyrkan', foremal: 'termos' },
    holm: { plats: 'hembygd', foremal: 'paraply' },
    sjoberg: { plats: 'bageriet', foremal: 'korg' },
  },
  upplosning:
    'Holm rullade ihop kartan och gömde den i paraplyet. Hon har sorterat byns post i trettio år och vet att Nyström fått brev från antikvariat hela hösten. Nu ville hon veta varför.',
  tavla: { lapp: 'Holm misstänker Nyström', kopplar: [4] },
};
