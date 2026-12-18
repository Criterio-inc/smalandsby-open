import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka02: Fall = {
  id: 'jul02',
  nr: 2,
  titel: 'Marknadskassan',
  ingress: 'Marknadens kassaskrin är borta.',
  scen: 'bilder/jul02.webp',
  personer: [bybor.berglund, bybor.lindqvist, bybor.lund],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'skolan', namn: 'Skolan', ikon: 'skola' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
        { id: 'glogg', namn: 'Glöggståndet', ikon: 'glogg' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'psalmbok', namn: 'Psalmbok', ikon: 'psalmbok' },
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
        { id: 'kassaskrin', namn: 'Kassaskrin', ikon: 'skrin' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Lindqvist hade psalmboken med sig, han övade inför luciakonserten.”', av: 'berglund', pastaende: samma(person('lindqvist'), foremal('psalmbok')) },
    { text: '”Kassaskrinet var aldrig i kyrkan.”', av: 'lindqvist', pastaende: inte(plats('kyrkan'), foremal('kassaskrin')) },
    { text: '”Lund rörde inte skrinet, det vet jag.”', av: 'lindqvist', pastaende: inte(person('lund'), foremal('kassaskrin')) },
    { text: '”Den som var i skolan lyste med en lykta i korridoren.”', av: 'lund', pastaende: samma(plats('skolan'), foremal('lykta')) },
  ],
  brott: foremal('kassaskrin'),
  losning: {
    berglund: { plats: 'glogg', foremal: 'kassaskrin' },
    lindqvist: { plats: 'kyrkan', foremal: 'psalmbok' },
    lund: { plats: 'skolan', foremal: 'lykta' },
  },
  upplosning:
    'Berglund tog skrinet för att ingen skulle stjäla det, och glömde det i sakristian. Men han minns något annat från den kvällen: Lund och tomten grälade högljutt vid glöggståndet.',
  tavla: { lapp: 'Lund grälade med tomten på marknaden', kopplar: [1] },
};
