import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma } from './hjalp.ts';

export const fall10: Fall = {
  id: 'dagboken',
  nr: 10,
  titel: 'Prästens dagbok',
  ingress: 'Prästens dagbok från 1709 är borta.',
  scen: 'bilder/fall10-scen.webp',
  lognare: true,
  personer: [bybor.holm, bybor.nystrom, bybor.dahl, bybor.lindqvist],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'skolan', namn: 'Skolan', ikon: 'skola' },
        { id: 'prastgarden', namn: 'Prästgården', ikon: 'prastgard' },
        { id: 'posten', namn: 'Posten', ikon: 'post' },
        { id: 'arkivet', namn: 'Arkivet', ikon: 'arkiv' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'nycklar', namn: 'Nycklar', ikon: 'nyckel' },
        { id: 'brev', namn: 'Brev', ikon: 'brev' },
        { id: 'penna', namn: 'Penna', ikon: 'penna' },
        { id: 'dagbok', namn: 'Dagbok', ikon: 'dagbok' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Jag har inte varit i arkivet på flera år.”', av: 'holm', pastaende: inte(person('holm'), plats('arkivet')) },
    { text: '”Nyström satt och skrev brev hela eftermiddagen.”', av: 'lindqvist', pastaende: samma(person('nystrom'), foremal('brev')) },
    { text: '”Dahl var inne på posten och köpte frimärken.”', av: 'holm', pastaende: samma(person('dahl'), plats('posten')) },
    { text: 'Lindqvist rättade skrivningar i skolan.', pastaende: samma(person('lindqvist'), plats('skolan')) },
    { text: '”Jag satte inte min fot i arkivet.”', av: 'nystrom', pastaende: inte(person('nystrom'), plats('arkivet')) },
    { text: 'Nycklarna hängde på sin krok i prästgården.', pastaende: samma(plats('prastgarden'), foremal('nycklar')) },
  ],
  brott: foremal('dagbok'),
  losning: {
    holm: { plats: 'arkivet', foremal: 'dagbok' },
    nystrom: { plats: 'posten', foremal: 'brev' },
    dahl: { plats: 'prastgarden', foremal: 'nycklar' },
    lindqvist: { plats: 'skolan', foremal: 'penna' },
  },
  upplosning:
    'Holm lånade dagboken utan att fråga. På sista sidan har prästen skrivit sitt namn: Petrus Nyström. Nyström letar efter sin egen släkts kista.',
  tavla: { lapp: 'Prästen 1709 hette Nyström', kopplar: [7, 8] },
};
