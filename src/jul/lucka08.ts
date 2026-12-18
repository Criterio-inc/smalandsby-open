import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, person, plats, samma } from '../fall/hjalp.ts';

export const lucka08: Fall = {
  id: 'jul08',
  nr: 8,
  titel: 'Resväskan',
  ingress: 'En resväska står kvar på perrongen.',
  scen: 'bilder/jul08.webp',
  natt: true,
  lognare: true,
  personer: [bybor.holm, bybor.nystrom, bybor.lindqvist],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'pensionatet', namn: 'Pensionatet', ikon: 'pensionat' },
        { id: 'stationen', namn: 'Stationen', ikon: 'station' },
        { id: 'posten', namn: 'Posten', ikon: 'post' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'paraply', namn: 'Paraply', ikon: 'paraply' },
        { id: 'brev', namn: 'Brev', ikon: 'brev' },
        { id: 'resvaska', namn: 'Resväska', ikon: 'resvaska' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Den som var på posten hade ett paraply.”', av: 'holm', pastaende: samma(plats('posten'), foremal('paraply')) },
    { text: '”Lindqvist bar på ett brev.”', av: 'holm', pastaende: samma(person('lindqvist'), foremal('brev')) },
    { text: '”Den som var på posten hade ett brev.”', av: 'nystrom', pastaende: samma(plats('posten'), foremal('brev')) },
    { text: '”Jag var på pensionatet hela kvällen.”', av: 'holm', pastaende: samma(person('holm'), plats('pensionatet')) },
  ],
  brott: foremal('resvaska'),
  losning: {
    holm: { plats: 'stationen', foremal: 'resvaska' },
    nystrom: { plats: 'posten', foremal: 'brev' },
    lindqvist: { plats: 'pensionatet', foremal: 'paraply' },
  },
  upplosning:
    'Holm bar själv dit väskan. Den hade stått på posten med Vinbergs namn på lappen. Väskan var tom, så när som på en tågbiljett till Stockholm som aldrig använts.',
  tavla: { lapp: 'Vinbergs tågbiljett användes aldrig', kopplar: [4] },
};
