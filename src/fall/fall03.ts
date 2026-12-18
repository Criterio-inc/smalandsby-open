import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';

export const fall03: Fall = {
  id: 'kyrkklockan',
  nr: 3,
  titel: 'Klockan som slog vid midnatt',
  ingress: 'Kyrkklockan ringde mitt i natten.',
  scen: 'bilder/fall03-scen.webp',
  natt: true,
  personer: [bybor.nystrom, bybor.sjoberg, bybor.rask],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'tornet', namn: 'Tornet', ikon: 'klocktorn' },
        { id: 'kyrkogarden', namn: 'Kyrkogården', ikon: 'kyrkogard' },
        { id: 'prastgarden', namn: 'Prästgården', ikon: 'prastgard' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
        { id: 'nycklar', namn: 'Nycklar', ikon: 'nyckel' },
        { id: 'stege', namn: 'Stege', ikon: 'stege' },
      ],
    },
  ],
  ledtradar: [
    {
      text: 'Någon med en lykta syntes gå mellan gravstenarna.',
      pastaende: { typ: 'samma', a: { kat: 'foremal', post: 'lykta' }, b: { kat: 'plats', post: 'kyrkogarden' } },
    },
    {
      text: 'Rask säger att hon aldrig rör nycklar som inte är hennes.',
      av: 'rask',
      pastaende: { typ: 'inte', a: { person: 'rask' }, b: { kat: 'foremal', post: 'nycklar' } },
    },
    {
      text: 'Stegen stod inte lutad mot prästgården.',
      pastaende: { typ: 'inte', a: { kat: 'foremal', post: 'stege' }, b: { kat: 'plats', post: 'prastgarden' } },
    },
    {
      text: 'Sjöberg har aldrig fått låna prästgårdens nycklar.',
      pastaende: { typ: 'inte', a: { person: 'sjoberg' }, b: { kat: 'foremal', post: 'nycklar' } },
    },
    {
      text: 'Rask är höjdrädd och klättrar aldrig på något.',
      pastaende: { typ: 'inte', a: { person: 'rask' }, b: { kat: 'foremal', post: 'stege' } },
    },
  ],
  brott: { kat: 'plats', post: 'tornet' },
  losning: {
    nystrom: { plats: 'prastgarden', foremal: 'nycklar' },
    sjoberg: { plats: 'tornet', foremal: 'stege' },
    rask: { plats: 'kyrkogarden', foremal: 'lykta' },
  },
  upplosning:
    'Sjöberg klättrade upp i tornet för att läsa inskriptionen på den gamla klockan. Han stötte till kläppen med armbågen. På klockan står ett årtal, 1709, och två ord: "Under kvarnen".',
  tavla: { lapp: 'Kyrkklockan: 1709, ”Under kvarnen”', kopplar: [1] },
};
