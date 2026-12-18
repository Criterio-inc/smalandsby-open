import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka13: Fall = {
  id: 'jul13',
  nr: 13,
  titel: 'Luciakronan',
  ingress: 'Luciakronan försvann före tåget.',
  scen: 'bilder/jul13.webp',
  lognare: true,
  personer: [bybor.holm, bybor.ek, bybor.lindqvist, bybor.sjoberg],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'bageriet', namn: 'Bageriet', ikon: 'bageri' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
        { id: 'posten', namn: 'Posten', ikon: 'post' },
        { id: 'skolan', namn: 'Skolan', ikon: 'skola' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'psalmbok', namn: 'Psalmbok', ikon: 'psalmbok' },
        { id: 'brev', namn: 'Brev', ikon: 'brev' },
        { id: 'krona', namn: 'Luciakrona', ikon: 'krona' },
        { id: 'korg', namn: 'Korg', ikon: 'korg' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Korgen var inte i bageriet.”', av: 'holm', pastaende: inte(plats('bageriet'), foremal('korg')) },
    { text: '”Kronan var aldrig i kyrkan.”', av: 'holm', pastaende: inte(plats('kyrkan'), foremal('krona')) },
    { text: '”Ek var i skolan och övade.”', av: 'ek', pastaende: samma(person('ek'), plats('skolan')) },
    { text: '”Jag bar på breven.”', av: 'sjoberg', pastaende: samma(person('sjoberg'), foremal('brev')) },
    { text: '”Kronan låg i skolan.”', av: 'holm', pastaende: samma(plats('skolan'), foremal('krona')) },
  ],
  brott: foremal('krona'),
  losning: {
    holm: { plats: 'kyrkan', foremal: 'krona' },
    ek: { plats: 'skolan', foremal: 'psalmbok' },
    lindqvist: { plats: 'bageriet', foremal: 'korg' },
    sjoberg: { plats: 'posten', foremal: 'brev' },
  },
  upplosning:
    'Holm gömde kronan så att hennes barnbarn skulle få gå Lucia. Ingen blev arg. Men i kronans låda låg ett kvitto: tio burkar sill och en ullfilt, köpta av Rask.',
  tavla: { lapp: 'Rask köper mat och filtar för två', kopplar: [3, 10] },
};
