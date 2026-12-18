import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka23: Fall = {
  id: 'jul23',
  nr: 23,
  titel: 'Tomten på bron',
  ingress: 'En tomte stod på bron i snöstormen.',
  scen: 'bilder/jul23.webp',
  natt: true,
  lognare: true,
  personer: [bybor.berglund, bybor.rask, bybor.holm, bybor.lindqvist],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'bron', namn: 'Bron', ikon: 'bro' },
        { id: 'skolan', namn: 'Skolan', ikon: 'skola' },
        { id: 'kvarnen', namn: 'Kvarnen', ikon: 'kvarn' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'psalmbok', namn: 'Psalmbok', ikon: 'psalmbok' },
        { id: 'tomteluva', namn: 'Tomteluva', ikon: 'tomtefigur' },
        { id: 'kikare', namn: 'Kikare', ikon: 'kikare' },
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Lindqvist hade en lykta.”', av: 'berglund', pastaende: samma(person('lindqvist'), foremal('lykta')) },
    { text: '”Tomteluvan var inte på bron.”', av: 'berglund', pastaende: inte(plats('bron'), foremal('tomteluva')) },
    { text: '”Holm var vid kvarnen.”', av: 'berglund', pastaende: samma(person('holm'), plats('kvarnen')) },
    { text: '”Rask var vid kvarnen.”', av: 'holm', pastaende: samma(person('rask'), plats('kvarnen')) },
    { text: '”Psalmboken var inte i skolan.”', av: 'rask', pastaende: inte(plats('skolan'), foremal('psalmbok')) },
    { text: '”Holm hade ingen psalmbok.”', av: 'berglund', pastaende: inte(person('holm'), foremal('psalmbok')) },
  ],
  brott: plats('bron'),
  losning: {
    berglund: { plats: 'bron', foremal: 'tomteluva' },
    rask: { plats: 'kvarnen', foremal: 'lykta' },
    holm: { plats: 'kyrkan', foremal: 'psalmbok' },
    lindqvist: { plats: 'skolan', foremal: 'kikare' },
  },
  upplosning:
    'Det var Berglund i tomteluva, på väg hem från körövningen. Men han såg en till: en lång tomte vid kvarnen som stod länge och tittade mot kyrkan.',
  tavla: { lapp: 'Den riktiga tomten tvekar vid kvarnen', kopplar: [15, 18] },
};
