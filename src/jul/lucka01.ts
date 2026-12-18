import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka01: Fall = {
  id: 'jul01',
  nr: 1,
  titel: 'Tomteluvan i snön',
  ingress: 'Tomten låg i snön. Nu är han borta.',
  scen: 'bilder/jul01.webp',
  natt: true,
  personer: [bybor.nystrom, bybor.holm, bybor.sjoberg],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'bageriet', namn: 'Bageriet', ikon: 'bageri' },
        { id: 'hembygd', namn: 'Hembygdsgården', ikon: 'hembygd' },
        { id: 'posten', namn: 'Posten', ikon: 'post' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'nycklar', namn: 'Nycklar', ikon: 'nyckel' },
        { id: 'pepparkakor', namn: 'Pepparkakor', ikon: 'pepparkaka' },
        { id: 'gloggkanna', namn: 'Glöggkanna', ikon: 'glogg' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Den som hade nycklarna låste in sig på hembygdsgården.”', av: 'nystrom', pastaende: samma(plats('hembygd'), foremal('nycklar')) },
    { text: 'Nyström var på hembygdsgården hela kvällen.', pastaende: samma(person('nystrom'), plats('hembygd')) },
    { text: '”Sjöberg var inte i bageriet, han var ute och sprang ärenden.”', av: 'holm', pastaende: inte(person('sjoberg'), plats('bageriet')) },
    { text: 'Holm köpte pepparkakor på vägen hem.', pastaende: samma(person('holm'), foremal('pepparkakor')) },
  ],
  brott: foremal('nycklar'),
  losning: {
    nystrom: { plats: 'hembygd', foremal: 'nycklar' },
    holm: { plats: 'bageriet', foremal: 'pepparkakor' },
    sjoberg: { plats: 'posten', foremal: 'gloggkanna' },
  },
  upplosning:
    'Nyström hade hembygdsföreningens nycklar och lånade ut tomtedräkten till en främling som betalade bra för att få vara tomte på marknaden. Hon såg aldrig hans ansikte under skägget.',
  tavla: { lapp: 'Tomtedräkten hyrdes ut till en främling' },
};
