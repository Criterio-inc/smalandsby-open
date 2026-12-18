import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka03: Fall = {
  id: 'jul03',
  nr: 3,
  titel: 'Pepparkakshuset',
  ingress: 'Bageriets pepparkakshus rasade i natt.',
  scen: 'bilder/jul03.webp',
  personer: [bybor.rask, bybor.ek, bybor.sjoberg],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'bageriet', namn: 'Bageriet', ikon: 'bageri' },
        { id: 'biblioteket', namn: 'Biblioteket', ikon: 'bibliotek' },
        { id: 'kvarnen', namn: 'Kvarnen', ikon: 'kvarn' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'bok', namn: 'Bok', ikon: 'psalmbok' },
        { id: 'korg', namn: 'Korg', ikon: 'korg' },
        { id: 'skyffel', namn: 'Snöskyffel', ikon: 'spade' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Den som var vid kvarnen skottade snö med en skyffel.”', av: 'ek', pastaende: samma(plats('kvarnen'), foremal('skyffel')) },
    { text: '”Rask var i bageriet före alla andra.”', av: 'sjoberg', pastaende: samma(person('rask'), plats('bageriet')) },
    { text: '”Den som var i biblioteket satt med en bok.”', av: 'sjoberg', pastaende: samma(plats('biblioteket'), foremal('bok')) },
    { text: '”Sjöberg var inte i biblioteket.”', av: 'rask', pastaende: inte(person('sjoberg'), plats('biblioteket')) },
  ],
  brott: plats('bageriet'),
  losning: {
    rask: { plats: 'bageriet', foremal: 'korg' },
    ek: { plats: 'biblioteket', foremal: 'bok' },
    sjoberg: { plats: 'kvarnen', foremal: 'skyffel' },
  },
  upplosning:
    'Rask kom före gryningen och köpte bröd för två, fast hon bor ensam. I brådskan stötte hon till pepparkakshuset med korgen och smet ut innan någon hann se henne.',
  tavla: { lapp: 'Rask köper bröd för två', kopplar: [1] },
};
