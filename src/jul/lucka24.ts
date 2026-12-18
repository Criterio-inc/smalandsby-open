import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka24: Fall = {
  id: 'jul24',
  nr: 24,
  titel: 'Julafton',
  ingress: 'Kyrkdörren öppnas på julafton.',
  scen: 'bilder/jul24.webp',
  natt: true,
  lognare: true,
  final: true,
  personer: [bybor.rask, bybor.lund, bybor.ek, bybor.nystrom],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'bron', namn: 'Bron', ikon: 'bro' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
        { id: 'hembygd', namn: 'Hembygdsgården', ikon: 'hembygd' },
        { id: 'kvarnen', namn: 'Kvarnen', ikon: 'kvarn' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'psalmbok', namn: 'Psalmbok', ikon: 'psalmbok' },
        { id: 'nycklar', namn: 'Nycklar', ikon: 'nyckel' },
        { id: 'tomteluva', namn: 'Tomteluva', ikon: 'tomtefigur' },
        { id: 'lingonsylt', namn: 'Lingonsylt', ikon: 'sylt' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Ek hade ingen tomteluva.”', av: 'rask', pastaende: inte(person('ek'), foremal('tomteluva')) },
    { text: '”Ek hade psalmboken.”', av: 'rask', pastaende: samma(person('ek'), foremal('psalmbok')) },
    { text: '”Lund hade psalmboken med sig.”', av: 'ek', pastaende: samma(person('lund'), foremal('psalmbok')) },
    { text: '”Den som stod på bron hade tomteluvan.”', av: 'lund', pastaende: samma(plats('bron'), foremal('tomteluva')) },
    { text: '”Psalmboken var inte på hembygdsgården.”', av: 'nystrom', pastaende: inte(plats('hembygd'), foremal('psalmbok')) },
    { text: '”Jag var inte i kvarnen.”', av: 'rask', pastaende: inte(person('rask'), plats('kvarnen')) },
  ],
  brott: foremal('lingonsylt'),
  losning: {
    rask: { plats: 'kvarnen', foremal: 'lingonsylt' },
    lund: { plats: 'kyrkan', foremal: 'psalmbok' },
    ek: { plats: 'bron', foremal: 'tomteluva' },
    nystrom: { plats: 'hembygd', foremal: 'nycklar' },
  },
  upplosning:
    'Rask hällde lingonsylten i snön och lät Vinberg gömma sig i kvarnen. Nu kliver han själv in genom kyrkdörren med tomteluvan i handen. Han lever, och inför hela byn ber han Lund om förlåtelse.',
  tavla: { lapp: 'Vinberg lever', kopplar: [15, 23] },
};
