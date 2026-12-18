import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma } from './hjalp.ts';

export const fall14: Fall = {
  id: 'sparen',
  nr: 14,
  titel: 'Spåren i frosten',
  ingress: 'Någon har varit uppe på föreningens vind.',
  scen: 'bilder/fall14-scen.webp',
  lognare: true,
  personer: [bybor.berglund, bybor.ek, bybor.dahl, bybor.lindqvist],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'kvarnen', namn: 'Kvarnen', ikon: 'kvarn' },
        { id: 'skolan', namn: 'Skolan', ikon: 'skola' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
        { id: 'hembygd', namn: 'Hembygdsgården', ikon: 'hembygd' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'stege', namn: 'Stege', ikon: 'stege' },
        { id: 'kikare', namn: 'Kikare', ikon: 'kikare' },
        { id: 'penna', namn: 'Penna', ikon: 'penna' },
        { id: 'psalmbok', namn: 'Psalmbok', ikon: 'psalmbok' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Ek var inte i närheten av kvarnen.”', av: 'berglund', pastaende: inte(person('ek'), plats('kvarnen')) },
    { text: 'Lindqvist hade en penna bakom örat.', pastaende: samma(person('lindqvist'), foremal('penna')) },
    { text: 'Ingen tittade i någon kikare i kyrkan.', pastaende: inte(plats('kyrkan'), foremal('kikare')) },
    { text: '”Den som var vid kvarnen satt och skrev med en penna.”', av: 'berglund', pastaende: samma(plats('kvarnen'), foremal('penna')) },
    { text: '”Lindqvist satt i kyrkan hela morgonen.”', av: 'berglund', pastaende: samma(person('lindqvist'), plats('kyrkan')) },
    { text: 'Berglund bar på en stege genom byn.', pastaende: samma(person('berglund'), foremal('stege')) },
  ],
  brott: plats('hembygd'),
  losning: {
    berglund: { plats: 'hembygd', foremal: 'stege' },
    ek: { plats: 'kvarnen', foremal: 'kikare' },
    dahl: { plats: 'kyrkan', foremal: 'psalmbok' },
    lindqvist: { plats: 'skolan', foremal: 'penna' },
  },
  upplosning:
    'Berglund följde fotspåren i morgonfrosten, från kvarnen ända till hembygdsgården. Han ställde stegen mot vindsluckan. Där uppe stod en tom trälåda med samma sigill som i valvet.',
  tavla: { lapp: 'Spår från kvarnen till hembygdsgården', kopplar: [13] },
};
