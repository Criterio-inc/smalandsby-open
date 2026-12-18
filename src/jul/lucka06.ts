import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, person, plats, samma } from '../fall/hjalp.ts';

export const lucka06: Fall = {
  id: 'jul06',
  nr: 6,
  titel: 'Det utrivna arkivet',
  ingress: 'En sida är utriven ur tidningsarkivet.',
  scen: 'bilder/jul06.webp',
  natt: true,
  lognare: true,
  personer: [bybor.berglund, bybor.ek, bybor.sjoberg, bybor.nystrom],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'bageriet', namn: 'Bageriet', ikon: 'bageri' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
        { id: 'hembygd', namn: 'Hembygdsgården', ikon: 'hembygd' },
        { id: 'biblioteket', namn: 'Biblioteket', ikon: 'bibliotek' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'nycklar', namn: 'Nycklar', ikon: 'nyckel' },
        { id: 'korg', namn: 'Korg', ikon: 'korg' },
        { id: 'sax', namn: 'Sax', ikon: 'sax' },
        { id: 'ljusstake', namn: 'Ljusstake', ikon: 'ljus' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Ek hade hembygdsgårdens nycklar.”', av: 'berglund', pastaende: samma(person('ek'), foremal('nycklar')) },
    { text: '”Jag var på hembygdsgården hela kvällen.”', av: 'berglund', pastaende: samma(person('berglund'), plats('hembygd')) },
    { text: '”Den som var i kyrkan bar en ljusstake.”', av: 'ek', pastaende: samma(plats('kyrkan'), foremal('ljusstake')) },
    { text: 'Nyström har nycklarna till hembygdsgården.', pastaende: samma(person('nystrom'), foremal('nycklar')) },
    { text: '”Jag stod i bageriet och bakade.”', av: 'sjoberg', pastaende: samma(person('sjoberg'), plats('bageriet')) },
  ],
  brott: foremal('sax'),
  losning: {
    berglund: { plats: 'biblioteket', foremal: 'sax' },
    ek: { plats: 'kyrkan', foremal: 'ljusstake' },
    sjoberg: { plats: 'bageriet', foremal: 'korg' },
    nystrom: { plats: 'hembygd', foremal: 'nycklar' },
  },
  upplosning:
    'Berglund klippte ut en artikel från 1987: en antikvarie från Växjö försvann en vinter och dök upp igen till våren, när hans skulder var glömda. Antikvarien hette Vinberg.',
  tavla: { lapp: 'Vinberg har försvunnit en gång förut', kopplar: [4] },
};
