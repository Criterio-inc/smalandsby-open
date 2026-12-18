import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma } from './hjalp.ts';

export const fall12: Fall = {
  id: 'nyckeln',
  nr: 12,
  titel: 'Nyckeln till valvet',
  ingress: 'Nyströms nycklar försvann under mötet.',
  scen: 'bilder/fall12-scen.webp',
  lognare: true,
  personer: [bybor.rask, bybor.holm, bybor.sjoberg, bybor.dahl],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'hembygd', namn: 'Hembygdsgården', ikon: 'hembygd' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
        { id: 'posten', namn: 'Posten', ikon: 'post' },
        { id: 'kvarnen', namn: 'Kvarnen', ikon: 'kvarn' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'korg', namn: 'Korg', ikon: 'korg' },
        { id: 'nycklar', namn: 'Nycklar', ikon: 'nyckel' },
        { id: 'termos', namn: 'Termos', ikon: 'termos' },
        { id: 'paraply', namn: 'Paraply', ikon: 'paraply' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Holm hade inget paraply med sig.”', av: 'rask', pastaende: inte(person('holm'), foremal('paraply')) },
    { text: '”Dahl var på mötet i hembygdsgården.”', av: 'rask', pastaende: samma(person('dahl'), plats('hembygd')) },
    { text: '”Jag hann aldrig till posten.”', av: 'dahl', pastaende: inte(person('dahl'), plats('posten')) },
    { text: '”Den med termosen var inte i kyrkan.”', av: 'dahl', pastaende: inte(plats('kyrkan'), foremal('termos')) },
    { text: '”Rask var inte hemma vid kvarnen.”', av: 'sjoberg', pastaende: inte(person('rask'), plats('kvarnen')) },
    { text: '”Dahl har aldrig varit uppe vid kvarnen.”', av: 'rask', pastaende: inte(person('dahl'), plats('kvarnen')) },
    { text: 'Holm sorterade post som vanligt.', pastaende: samma(person('holm'), plats('posten')) },
    { text: '”Nycklarna fanns inte i kyrkan, det vet jag.”', av: 'holm', pastaende: inte(plats('kyrkan'), foremal('nycklar')) },
  ],
  brott: foremal('nycklar'),
  losning: {
    rask: { plats: 'hembygd', foremal: 'nycklar' },
    holm: { plats: 'posten', foremal: 'paraply' },
    sjoberg: { plats: 'kyrkan', foremal: 'korg' },
    dahl: { plats: 'kvarnen', foremal: 'termos' },
  },
  upplosning:
    'Rask tog nyckelknippan för att skydda kvarnen. En av nycklarna är av gammalt järn och har årtalet 1709 inristat. När Nyström fick veta det log hon bara. Varför var hon inte orolig?',
  tavla: { lapp: 'Nyström har nyckeln till valvet', kopplar: [10, 11] },
};
