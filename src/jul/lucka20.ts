import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, person, plats, samma } from '../fall/hjalp.ts';

export const lucka20: Fall = {
  id: 'jul20',
  nr: 20,
  titel: 'Lyktan på graven',
  ingress: 'En lykta brinner på en okänd grav.',
  scen: 'bilder/jul20.webp',
  natt: true,
  lognare: true,
  personer: [bybor.ek, bybor.dahl, bybor.lund, bybor.berglund],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'biblioteket', namn: 'Biblioteket', ikon: 'bibliotek' },
        { id: 'kyrkogarden', namn: 'Kyrkogården', ikon: 'kyrkogard' },
        { id: 'prastgarden', namn: 'Prästgården', ikon: 'prastgard' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'gravlykta', namn: 'Gravlykta', ikon: 'lykta' },
        { id: 'nycklar', namn: 'Nycklar', ikon: 'nyckel' },
        { id: 'psalmbok', namn: 'Psalmbok', ikon: 'psalmbok' },
        { id: 'bok', namn: 'Bok', ikon: 'psalmbok' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Jag hade psalmboken med mig.”', av: 'ek', pastaende: samma(person('ek'), foremal('psalmbok')) },
    { text: '”Lund hade nycklarna.”', av: 'berglund', pastaende: samma(person('lund'), foremal('nycklar')) },
    { text: '”Lund var i prästgården.”', av: 'dahl', pastaende: samma(person('lund'), plats('prastgarden')) },
    { text: '”Dahl var i kyrkan.”', av: 'berglund', pastaende: samma(person('dahl'), plats('kyrkan')) },
    { text: '”Berglund bar gravlyktan.”', av: 'ek', pastaende: samma(person('berglund'), foremal('gravlykta')) },
    { text: '”Psalmboken låg i biblioteket.”', av: 'ek', pastaende: samma(plats('biblioteket'), foremal('psalmbok')) },
  ],
  brott: plats('kyrkogarden'),
  losning: {
    ek: { plats: 'kyrkogarden', foremal: 'gravlykta' },
    dahl: { plats: 'kyrkan', foremal: 'psalmbok' },
    lund: { plats: 'prastgarden', foremal: 'nycklar' },
    berglund: { plats: 'biblioteket', foremal: 'bok' },
  },
  upplosning:
    'Ek tände lyktan på Vinbergs mors grav. Hon och Vinberg var förlovade en gång, för länge sedan. Hon har vetat att han lever sedan stjärnan i granen.',
  tavla: { lapp: 'Ek och Vinberg var förlovade', kopplar: [9] },
};
