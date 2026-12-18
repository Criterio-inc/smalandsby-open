import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma } from './hjalp.ts';

export const fall18: Fall = {
  id: 'breven2',
  nr: 18,
  titel: 'De anonyma breven',
  ingress: 'Alla i byn har fått ett brev utan avsändare.',
  scen: 'bilder/fall18-scen.webp',
  lognare: true,
  personer: [bybor.lindqvist, bybor.holm, bybor.ek, bybor.nystrom],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'skolan', namn: 'Skolan', ikon: 'skola' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
        { id: 'biblioteket', namn: 'Biblioteket', ikon: 'bibliotek' },
        { id: 'posten', namn: 'Posten', ikon: 'post' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'nycklar', namn: 'Järnnyckel', ikon: 'nyckel' },
        { id: 'psalmbok', namn: 'Psalmbok', ikon: 'psalmbok' },
        { id: 'brev', namn: 'Brev', ikon: 'brev' },
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Ek stod på posten och köpte frimärken.”', av: 'lindqvist', pastaende: samma(person('ek'), plats('posten')) },
    { text: '”Jag har inte varit i biblioteket på hela veckan.”', av: 'lindqvist', pastaende: inte(person('lindqvist'), plats('biblioteket')) },
    { text: '”Den som var i kyrkan bläddrade i en psalmbok.”', av: 'nystrom', pastaende: samma(plats('kyrkan'), foremal('psalmbok')) },
    { text: '”Holm hade ingen psalmbok med sig.”', av: 'nystrom', pastaende: inte(person('holm'), foremal('psalmbok')) },
    { text: 'Ek höll kvällskurs i skolan.', pastaende: samma(person('ek'), plats('skolan')) },
    { text: 'Ek gick hem med en lykta.', pastaende: samma(person('ek'), foremal('lykta')) },
  ],
  brott: foremal('brev'),
  losning: {
    lindqvist: { plats: 'biblioteket', foremal: 'brev' },
    holm: { plats: 'posten', foremal: 'nycklar' },
    ek: { plats: 'skolan', foremal: 'lykta' },
    nystrom: { plats: 'kyrkan', foremal: 'psalmbok' },
  },
  upplosning:
    'Lindqvist skrev breven i biblioteket. ”Kom till kyrkan på fredag och ta med det ni vet”, stod det. För första gången lägger byborna ihop sina ledtrådar.',
  tavla: { lapp: 'Byborna lägger ihop sina ledtrådar', kopplar: [16, 17] },
};
