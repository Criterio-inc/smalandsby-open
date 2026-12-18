import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma } from './hjalp.ts';

export const fall20: Fall = {
  id: 'kistan',
  nr: 20,
  titel: 'Sockenkistan',
  ingress: 'Kistan är på väg att lämna byn.',
  scen: 'bilder/fall20-scen.webp',
  lognare: true,
  final: true,
  personer: [bybor.nystrom, bybor.ek, bybor.holm, bybor.rask],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'hembygd', namn: 'Hembygdsgården', ikon: 'hembygd' },
        { id: 'stationen', namn: 'Stationen', ikon: 'station' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
        { id: 'torget', namn: 'Torget', ikon: 'torg' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'forstoringsglas', namn: 'Förstoringsglas', ikon: 'forstoringsglas' },
        { id: 'fraktsedel', namn: 'Fraktsedel', ikon: 'fraktsedel' },
        { id: 'kikare', namn: 'Kikare', ikon: 'kikare' },
        { id: 'nycklar', namn: 'Järnnyckel', ikon: 'nyckel' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Ek hade inget förstoringsglas med sig.”', av: 'nystrom', pastaende: inte(person('ek'), foremal('forstoringsglas')) },
    { text: '”Det var Rask som gick runt med förstoringsglaset.”', av: 'nystrom', pastaende: samma(person('rask'), foremal('forstoringsglas')) },
    { text: 'Holm var inte i kyrkan.', pastaende: inte(person('holm'), plats('kyrkan')) },
    { text: '”Den som hade nycklarna stod på torget.”', av: 'nystrom', pastaende: samma(plats('torget'), foremal('nycklar')) },
    { text: '”Nycklarna hängde kvar i hembygdsgården.”', av: 'rask', pastaende: samma(plats('hembygd'), foremal('nycklar')) },
    { text: '”Den som var i kyrkan hade inget förstoringsglas.”', av: 'ek', pastaende: inte(plats('kyrkan'), foremal('forstoringsglas')) },
    { text: '”Ingen på stationen hade någon fraktsedel.”', av: 'nystrom', pastaende: inte(plats('stationen'), foremal('fraktsedel')) },
  ],
  brott: foremal('fraktsedel'),
  losning: {
    nystrom: { plats: 'stationen', foremal: 'fraktsedel' },
    ek: { plats: 'torget', foremal: 'forstoringsglas' },
    holm: { plats: 'hembygd', foremal: 'nycklar' },
    rask: { plats: 'kyrkan', foremal: 'kikare' },
  },
  upplosning:
    'Hon lät byborna leta åt henne i ett helt år, fann kistan och tänkte sälja den på auktion. Men hela byn stod på perrongen när tåget kom. Kistan bars tillbaka till kyrkan, där den hör hemma.',
  tavla: { lapp: 'Nyström ville sälja byns historia', kopplar: [19, 18] },
};
