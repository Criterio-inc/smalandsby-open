import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';

export const fall01: Fall = {
  id: 'kvarnhjulet',
  nr: 1,
  titel: 'Kvarnhjulet står still',
  ingress: 'Någon kilade fast kvarnhjulet under natten.',
  scen: 'bilder/fall01-scen.webp',
  personer: [bybor.berglund, bybor.lund, bybor.ek],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
        { id: 'hamnen', namn: 'Hamnen', ikon: 'ankare' },
        { id: 'kvarnen', namn: 'Kvarnen', ikon: 'kvarn' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'ljusstake', namn: 'Ljusstake', ikon: 'ljus' },
        { id: 'ara', namn: 'Åra', ikon: 'ara' },
        { id: 'brevkniv', namn: 'Brevkniv', ikon: 'kniv' },
      ],
    },
  ],
  ledtradar: [
    {
      text: 'Berglund var vid hamnen.',
      pastaende: { typ: 'samma', a: { person: 'berglund' }, b: { kat: 'plats', post: 'hamnen' } },
    },
    {
      text: 'Åran satt fastkilad i kvarnhjulet.',
      pastaende: { typ: 'samma', a: { kat: 'foremal', post: 'ara' }, b: { kat: 'plats', post: 'kvarnen' } },
    },
    {
      text: 'Den som bar ljusstaken var inte i kyrkan.',
      pastaende: { typ: 'inte', a: { kat: 'foremal', post: 'ljusstake' }, b: { kat: 'plats', post: 'kyrkan' } },
    },
    {
      text: 'Ek säger att hon inte satte sin fot i kyrkan den kvällen.',
      av: 'ek',
      pastaende: { typ: 'inte', a: { person: 'ek' }, b: { kat: 'plats', post: 'kyrkan' } },
    },
  ],
  brott: { kat: 'plats', post: 'kvarnen' },
  losning: {
    berglund: { plats: 'hamnen', foremal: 'ljusstake' },
    lund: { plats: 'kyrkan', foremal: 'brevkniv' },
    ek: { plats: 'kvarnen', foremal: 'ara' },
  },
  upplosning:
    'Ek hade lånat åran från fiskebryggan. Hon ville att kvarnen skulle stå still en natt, så att ingen hörde vad som hände i biblioteket.',
  tavla: { lapp: 'Ek läser en gammal sockenbok om nätterna' },
};
