import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka22: Fall = {
  id: 'jul22',
  nr: 22,
  titel: 'Julbordet',
  ingress: 'Någon har tagit en tugga av skinkan.',
  scen: 'bilder/jul22.webp',
  personer: [bybor.lund, bybor.sjoberg, bybor.nystrom, bybor.ek],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'fiskboden', namn: 'Fiskboden', ikon: 'fiskbod' },
        { id: 'bageriet', namn: 'Bageriet', ikon: 'bageri' },
        { id: 'biblioteket', namn: 'Biblioteket', ikon: 'bibliotek' },
        { id: 'hembygd', namn: 'Hembygdsgården', ikon: 'hembygd' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'korg', namn: 'Korg', ikon: 'korg' },
        { id: 'bok', namn: 'Bok', ikon: 'psalmbok' },
        { id: 'skinka', namn: 'Skinka', ikon: 'skinka' },
        { id: 'kniv', namn: 'Kniv', ikon: 'kniv' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Sjöberg bar korgen.”', av: 'nystrom', pastaende: samma(person('sjoberg'), foremal('korg')) },
    { text: '”Kniven låg inte i biblioteket.”', av: 'nystrom', pastaende: inte(plats('biblioteket'), foremal('kniv')) },
    { text: 'Korgen stod i bageriet.', pastaende: samma(plats('bageriet'), foremal('korg')) },
    { text: '”Jag var på hembygdsgården.”', av: 'lund', pastaende: samma(person('lund'), plats('hembygd')) },
    { text: '”Ek satt med en bok.”', av: 'lund', pastaende: samma(person('ek'), foremal('bok')) },
    { text: '”Lund hade ingen kniv.”', av: 'nystrom', pastaende: inte(person('lund'), foremal('kniv')) },
  ],
  brott: foremal('skinka'),
  losning: {
    lund: { plats: 'hembygd', foremal: 'skinka' },
    sjoberg: { plats: 'bageriet', foremal: 'korg' },
    nystrom: { plats: 'fiskboden', foremal: 'kniv' },
    ek: { plats: 'biblioteket', foremal: 'bok' },
  },
  upplosning:
    'Lund erkänner direkt och skrattar för första gången i december. Han var i Växjö, och nu tror ingen längre att han rörde tomten.',
  tavla: { lapp: 'Ingen tror längre att Lund är skyldig', kopplar: [11] },
};
