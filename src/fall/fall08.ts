import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma } from './hjalp.ts';

export const fall08: Fall = {
  id: 'pensionatet',
  nr: 8,
  titel: 'Främlingen på pensionatet',
  ingress: 'Någon letade igenom en gästs rum.',
  scen: 'bilder/fall08-scen.webp',
  personer: [bybor.ek, bybor.lindqvist, bybor.lund, bybor.sjoberg],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'pensionatet', namn: 'Pensionatet', ikon: 'pensionat' },
        { id: 'bryggan', namn: 'Bryggan', ikon: 'brygga' },
        { id: 'bageriet', namn: 'Bageriet', ikon: 'bageri' },
        { id: 'stationen', namn: 'Stationen', ikon: 'station' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'termos', namn: 'Termos', ikon: 'termos' },
        { id: 'fiskespo', namn: 'Fiskespö', ikon: 'fiskespo' },
        { id: 'forstoringsglas', namn: 'Förstoringsglas', ikon: 'forstoringsglas' },
        { id: 'karta', namn: 'Karta', ikon: 'karta' },
      ],
    },
  ],
  ledtradar: [
    { text: 'Lindqvist bar en hoprullad karta under armen.', pastaende: samma(person('lindqvist'), foremal('karta')) },
    { text: 'Ingen tog med sig något fiskespö in på pensionatet.', pastaende: inte(plats('pensionatet'), foremal('fiskespo')) },
    { text: '”Jag hade min termos med mig, som alltid.”', av: 'sjoberg', pastaende: samma(person('sjoberg'), foremal('termos')) },
    { text: '”Lund var inte nere vid stationen.”', av: 'ek', pastaende: inte(person('lund'), plats('stationen')) },
    { text: '”Ek gick in på pensionatet strax efter nio.”', av: 'lindqvist', pastaende: samma(person('ek'), plats('pensionatet')) },
    { text: '”Sjöberg stod i bageriet hela förmiddagen.”', av: 'lund', pastaende: samma(person('sjoberg'), plats('bageriet')) },
  ],
  brott: plats('pensionatet'),
  losning: {
    ek: { plats: 'pensionatet', foremal: 'forstoringsglas' },
    lindqvist: { plats: 'stationen', foremal: 'karta' },
    lund: { plats: 'bryggan', foremal: 'fiskespo' },
    sjoberg: { plats: 'bageriet', foremal: 'termos' },
  },
  upplosning:
    'Ek letade igenom antikvarien Vinbergs rum. Hon hittade kvittot: Nyström har inte bara köpt kartan, utan också ”prästens dagbok från 1709”.',
  tavla: { lapp: 'Antikvarien Vinberg sålde kartan och en dagbok', kopplar: [4, 6] },
};
