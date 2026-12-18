import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka11: Fall = {
  id: 'jul11',
  nr: 11,
  titel: 'Lutfisken',
  ingress: 'Lutfisken i fiskboden är borta.',
  scen: 'bilder/jul11.webp',
  lognare: true,
  personer: [bybor.sjoberg, bybor.lund, bybor.holm],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'fiskboden', namn: 'Fiskboden', ikon: 'fiskbod' },
        { id: 'bageriet', namn: 'Bageriet', ikon: 'bageri' },
        { id: 'posten', namn: 'Posten', ikon: 'post' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'korg', namn: 'Korg', ikon: 'korg' },
        { id: 'lutfisk', namn: 'Lutfisk', ikon: 'lutfisk' },
        { id: 'brev', namn: 'Brev', ikon: 'brev' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Lund bar på lutfisken.”', av: 'sjoberg', pastaende: samma(person('lund'), foremal('lutfisk')) },
    { text: '”Holm hade inte några brev med sig.”', av: 'sjoberg', pastaende: inte(person('holm'), foremal('brev')) },
    { text: '”Korgen var inte i bageriet.”', av: 'sjoberg', pastaende: inte(plats('bageriet'), foremal('korg')) },
    { text: '”Korgen var aldrig i fiskboden.”', av: 'holm', pastaende: inte(plats('fiskboden'), foremal('korg')) },
    { text: '”Holm var på posten.”', av: 'lund', pastaende: samma(person('holm'), plats('posten')) },
  ],
  brott: foremal('lutfisk'),
  losning: {
    sjoberg: { plats: 'fiskboden', foremal: 'lutfisk' },
    lund: { plats: 'bageriet', foremal: 'korg' },
    holm: { plats: 'posten', foremal: 'brev' },
  },
  upplosning:
    'Sjöberg lånade lutfisken till en provlagning och nekade först. I fiskboden såg han Lunds tågbiljett på väggen: Lund var i Växjö natten då tomten försvann.',
  tavla: { lapp: 'Lund var i Växjö den natten', kopplar: [2] },
};
