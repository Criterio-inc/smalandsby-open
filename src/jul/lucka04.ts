import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka04: Fall = {
  id: 'jul04',
  nr: 4,
  titel: 'Brevet till Stockholm',
  ingress: 'Någon har sprättat upp ett brev.',
  scen: 'bilder/jul04.webp',
  natt: true,
  personer: [bybor.lund, bybor.holm, bybor.dahl],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'posten', namn: 'Posten', ikon: 'post' },
        { id: 'prastgarden', namn: 'Prästgården', ikon: 'prastgard' },
        { id: 'fiskboden', namn: 'Fiskboden', ikon: 'fiskbod' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'brev', namn: 'Brev', ikon: 'brev' },
        { id: 'brevkniv', namn: 'Brevkniv', ikon: 'kniv' },
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Brevet låg aldrig i fiskboden.”', av: 'holm', pastaende: inte(plats('fiskboden'), foremal('brev')) },
    { text: '”Jag gick med lyktan genom snön.”', av: 'dahl', pastaende: samma(person('dahl'), foremal('lykta')) },
    { text: '”Jag sorterade breven själv.”', av: 'holm', pastaende: samma(person('holm'), foremal('brev')) },
    { text: '”Holm var inte i prästgården.”', av: 'dahl', pastaende: inte(person('holm'), plats('prastgarden')) },
    { text: '”Dahl gick aldrig ner till fiskboden.”', av: 'holm', pastaende: inte(person('dahl'), plats('fiskboden')) },
  ],
  brott: foremal('brevkniv'),
  losning: {
    lund: { plats: 'fiskboden', foremal: 'brevkniv' },
    holm: { plats: 'posten', foremal: 'brev' },
    dahl: { plats: 'prastgarden', foremal: 'lykta' },
  },
  upplosning:
    'Lund hittade ett brev i snön vid dammen och kunde inte låta bli att öppna det. Det var till ett auktionshus i Stockholm. Vinberg var skyldig dem en förmögenhet.',
  tavla: { lapp: 'Vinberg var skyldig pengar i Stockholm', kopplar: [2] },
};
