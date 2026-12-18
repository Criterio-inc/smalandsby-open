import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka18: Fall = {
  id: 'jul18',
  nr: 18,
  titel: 'Bastun',
  ingress: 'Bastun var varm mitt i natten.',
  scen: 'bilder/jul18.webp',
  personer: [bybor.sjoberg, bybor.lund, bybor.rask, bybor.berglund],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'bryggan', namn: 'Bryggan', ikon: 'brygga' },
        { id: 'bageriet', namn: 'Bageriet', ikon: 'bageri' },
        { id: 'bastun', namn: 'Bastun', ikon: 'flamma' },
        { id: 'kvarnen', namn: 'Kvarnen', ikon: 'kvarn' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'termos', namn: 'Termos', ikon: 'termos' },
        { id: 'ved', namn: 'Ved', ikon: 'brasa' },
        { id: 'handduk', namn: 'Handduk', ikon: 'handduk' },
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Jag hade ingen lykta.”', av: 'berglund', pastaende: inte(person('berglund'), foremal('lykta')) },
    { text: '”Sjöberg bar på ved.”', av: 'rask', pastaende: samma(person('sjoberg'), foremal('ved')) },
    { text: '”Jag var på bryggan.”', av: 'lund', pastaende: samma(person('lund'), plats('bryggan')) },
    { text: '”Jag hade en handduk.”', av: 'lund', pastaende: samma(person('lund'), foremal('handduk')) },
    { text: 'Veden var inte vid kvarnen.', pastaende: inte(plats('kvarnen'), foremal('ved')) },
    { text: '”Berglund var i bageriet.”', av: 'lund', pastaende: samma(person('berglund'), plats('bageriet')) },
  ],
  brott: plats('bastun'),
  losning: {
    sjoberg: { plats: 'bastun', foremal: 'ved' },
    lund: { plats: 'bryggan', foremal: 'handduk' },
    rask: { plats: 'kvarnen', foremal: 'lykta' },
    berglund: { plats: 'bageriet', foremal: 'termos' },
  },
  upplosning:
    'Sjöberg kunde inte sova och eldade bastun. Genom fönstret såg han Rask och en lång man i tomteluva gå längs strandkanten.',
  tavla: { lapp: 'Rask och en lång man vid stranden', kopplar: [15] },
};
