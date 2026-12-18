import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';

export const fall02: Fall = {
  id: 'bullarna',
  nr: 2,
  titel: 'Bullarna som försvann',
  ingress: 'Hela morgonbaket försvann från bageriet.',
  scen: 'bilder/fall02-scen.webp',
  personer: [bybor.holm, bybor.lund, bybor.lindqvist],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'bageriet', namn: 'Bageriet', ikon: 'bageri' },
        { id: 'posten', namn: 'Posten', ikon: 'post' },
        { id: 'skolan', namn: 'Skolan', ikon: 'skola' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'cykel', namn: 'Cykel', ikon: 'cykel' },
        { id: 'korg', namn: 'Korg', ikon: 'korg' },
        { id: 'paraply', namn: 'Paraply', ikon: 'paraply' },
      ],
    },
  ],
  ledtradar: [
    {
      text: 'Paraplyet stod i postens paraplyställ hela morgonen.',
      pastaende: { typ: 'samma', a: { kat: 'foremal', post: 'paraply' }, b: { kat: 'plats', post: 'posten' } },
    },
    {
      text: 'Lund säger att han inte släppte sitt paraply en enda gång.',
      av: 'lund',
      pastaende: { typ: 'samma', a: { person: 'lund' }, b: { kat: 'foremal', post: 'paraply' } },
    },
    {
      text: 'Holm gick aldrig förbi bageriet den morgonen.',
      pastaende: { typ: 'inte', a: { person: 'holm' }, b: { kat: 'plats', post: 'bageriet' } },
    },
    {
      text: 'Den som cyklade hade bråttom till skolan.',
      pastaende: { typ: 'samma', a: { kat: 'foremal', post: 'cykel' }, b: { kat: 'plats', post: 'skolan' } },
    },
  ],
  brott: { kat: 'plats', post: 'bageriet' },
  losning: {
    holm: { plats: 'skolan', foremal: 'cykel' },
    lund: { plats: 'posten', foremal: 'paraply' },
    lindqvist: { plats: 'bageriet', foremal: 'korg' },
  },
  upplosning:
    'Lindqvist bar bullarna i en korg till skolan. Eleverna hade lovat att hjälpa honom gräva i skolans källare, och de ville ha betalt i kardemumma. Han letar efter något han läst om i en gammal sockenbok.',
  tavla: { lapp: 'Någon gräver i skolans källare', kopplar: [1] },
};
