import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma } from './hjalp.ts';

export const fall05: Fall = {
  id: 'halet',
  nr: 5,
  titel: 'Hålet vid strandkanten',
  ingress: 'Någon grävde ett hål nedanför kvarnen.',
  scen: 'bilder/fall05-scen.webp',
  lognare: true,
  personer: [bybor.lund, bybor.rask, bybor.lindqvist],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'strand', namn: 'Strandkanten', ikon: 'strand' },
        { id: 'bryggan', namn: 'Bryggan', ikon: 'brygga' },
        { id: 'kvarnen', namn: 'Kvarnen', ikon: 'kvarn' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'spade', namn: 'Spade', ikon: 'spade' },
        { id: 'fiskespo', namn: 'Fiskespö', ikon: 'fiskespo' },
        { id: 'hink', namn: 'Hink', ikon: 'hink' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Jag har inte rört någon spade på hela veckan.”', av: 'lund', pastaende: inte(person('lund'), foremal('spade')) },
    { text: '”Lindqvist hade sitt fiskespö med sig, det såg jag.”', av: 'rask', pastaende: samma(person('lindqvist'), foremal('fiskespo')) },
    { text: '”Rask var inte nere vid strandkanten.”', av: 'lindqvist', pastaende: inte(person('rask'), plats('strand')) },
    { text: 'Den som bar hinken stod aldrig på bryggan.', pastaende: inte(foremal('hink'), plats('bryggan')) },
  ],
  brott: plats('strand'),
  losning: {
    lund: { plats: 'strand', foremal: 'spade' },
    rask: { plats: 'kvarnen', foremal: 'hink' },
    lindqvist: { plats: 'bryggan', foremal: 'fiskespo' },
  },
  upplosning:
    'Lund, av alla. Berglund hade berättat om kartan över en kopp kaffe, och Lund kunde inte sova. Han grävde där krysset satt men hittade bara sten. ”Fel sida av ån”, muttrade han.',
  tavla: { lapp: 'Krysset på kartan ligger på andra sidan ån', kopplar: [4] },
};
