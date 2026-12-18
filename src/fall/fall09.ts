import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma } from './hjalp.ts';

export const fall09: Fall = {
  id: 'ljuset',
  nr: 9,
  titel: 'Ljuset i kvarnen',
  ingress: 'Det lyste i kvarnens källare mitt i natten.',
  scen: 'bilder/fall09-scen.webp',
  lognare: true,
  natt: true,
  personer: [bybor.sjoberg, bybor.rask, bybor.berglund],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'kallaren', namn: 'Kvarnkällaren', ikon: 'kvarn' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
        { id: 'bageriet', namn: 'Bageriet', ikon: 'bageri' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'psalmbok', namn: 'Psalmbok', ikon: 'psalmbok' },
        { id: 'hacka', namn: 'Hacka', ikon: 'hacka' },
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Den som hade hackan var i kyrkan och lagade golvet.”', av: 'sjoberg', pastaende: samma(plats('kyrkan'), foremal('hacka')) },
    { text: '”Rask var inte i bageriet i går kväll.”', av: 'sjoberg', pastaende: inte(person('rask'), plats('bageriet')) },
    { text: '”Den som satt i kyrkan bläddrade i en psalmbok.”', av: 'rask', pastaende: samma(plats('kyrkan'), foremal('psalmbok')) },
    { text: '”Jag hörde någon hacka i sten nere i kvarnkällaren.”', av: 'berglund', pastaende: samma(plats('kallaren'), foremal('hacka')) },
  ],
  brott: plats('kallaren'),
  losning: {
    sjoberg: { plats: 'kallaren', foremal: 'hacka' },
    rask: { plats: 'bageriet', foremal: 'lykta' },
    berglund: { plats: 'kyrkan', foremal: 'psalmbok' },
  },
  upplosning:
    'Sjöberg kunde inte glömma orden på kyrkklockan. Med hackan hittade han ett igenmurat valv längst in i kvarnens källare. Han fick inte upp det.',
  tavla: { lapp: 'Ett igenmurat valv i kvarnens källare', kopplar: [3, 5] },
};
