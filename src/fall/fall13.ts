import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, person, plats, samma, tid } from './hjalp.ts';

export const fall13: Fall = {
  id: 'valvet',
  nr: 13,
  titel: 'Valvet under kvarnen',
  ingress: 'Någon öppnade valvet i natt.',
  scen: 'bilder/fall13-scen.webp',
  natt: true,
  personer: [bybor.rask, bybor.sjoberg, bybor.lund],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'valvet', namn: 'Valvet', ikon: 'valv' },
        { id: 'bryggan', namn: 'Bryggan', ikon: 'brygga' },
        { id: 'bageriet', namn: 'Bageriet', ikon: 'bageri' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
        { id: 'nycklar', namn: 'Järnnyckel', ikon: 'nyckel' },
        { id: 'fiskespo', namn: 'Fiskespö', ikon: 'fiskespo' },
      ],
    },
    {
      id: 'tid',
      namn: 'Tid',
      poster: [
        { id: 'gryning', namn: 'Gryning', ikon: 'gryning' },
        { id: 'kvall', namn: 'Kväll', ikon: 'kvall' },
        { id: 'midnatt', namn: 'Midnatt', ikon: 'midnatt' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Det lyste från en lykta i bageriet.”', av: 'sjoberg', pastaende: samma(plats('bageriet'), foremal('lykta')) },
    { text: '”Rask bar järnnyckeln i ett snöre runt halsen.”', av: 'sjoberg', pastaende: samma(person('rask'), foremal('nycklar')) },
    { text: '”Den som stod på bryggan gick hem redan på kvällen.”', av: 'lund', pastaende: samma(plats('bryggan'), tid('kvall')) },
    { text: '”Den som hade järnnyckeln var ute vid midnatt.”', av: 'lund', pastaende: samma(foremal('nycklar'), tid('midnatt')) },
    { text: 'Sjöberg stod i bageriet som han brukar.', pastaende: samma(person('sjoberg'), plats('bageriet')) },
  ],
  brott: plats('valvet'),
  losning: {
    rask: { plats: 'valvet', foremal: 'nycklar', tid: 'midnatt' },
    sjoberg: { plats: 'bageriet', foremal: 'lykta', tid: 'gryning' },
    lund: { plats: 'bryggan', foremal: 'fiskespo', tid: 'kvall' },
  },
  upplosning:
    'Rask vred om järnnyckeln vid midnatt. Valvet var tomt. Bara ett gammalt lacksigill låg kvar på golvet, med bokstäverna P N.',
  tavla: { lapp: 'Valvet var redan tomt', kopplar: [9, 12] },
};
