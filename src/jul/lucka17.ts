import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka17: Fall = {
  id: 'jul17',
  nr: 17,
  titel: 'Skyltfönstret',
  ingress: 'Tomten i skyltfönstret är utbytt.',
  scen: 'bilder/jul17.webp',
  lognare: true,
  personer: [bybor.dahl, bybor.holm, bybor.sjoberg],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
        { id: 'lanthandeln', namn: 'Lanthandeln', ikon: 'torg' },
        { id: 'posten', namn: 'Posten', ikon: 'post' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'korg', namn: 'Korg', ikon: 'korg' },
        { id: 'brev', namn: 'Brev', ikon: 'brev' },
        { id: 'tomtefigur', namn: 'Tomtefigur', ikon: 'tomtefigur' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Holm var i lanthandeln.”', av: 'dahl', pastaende: samma(person('holm'), plats('lanthandeln')) },
    { text: '”Sjöberg var inte på posten.”', av: 'holm', pastaende: inte(person('sjoberg'), plats('posten')) },
    { text: 'Korgen stod i kyrkan.', pastaende: samma(plats('kyrkan'), foremal('korg')) },
    { text: 'Holm var inte i lanthandeln.', pastaende: inte(person('holm'), plats('lanthandeln')) },
    { text: '”Jag har aldrig rört tomtefiguren.”', av: 'dahl', pastaende: inte(person('dahl'), foremal('tomtefigur')) },
  ],
  brott: plats('lanthandeln'),
  losning: {
    dahl: { plats: 'lanthandeln', foremal: 'tomtefigur' },
    holm: { plats: 'posten', foremal: 'brev' },
    sjoberg: { plats: 'kyrkan', foremal: 'korg' },
  },
  upplosning:
    'Dahl lånade tomtefiguren till söndagsskolan. I lanthandelns kassabok såg hon något annat: Vinbergs gamla skuld, betald kontant i går.',
  tavla: { lapp: 'Vinbergs skuld betaldes i går', kopplar: [4, 14] },
};
