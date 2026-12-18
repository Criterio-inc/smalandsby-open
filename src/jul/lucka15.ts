import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka15: Fall = {
  id: 'jul15',
  nr: 15,
  titel: 'Bädden i kvarnen',
  ingress: 'Någon har bott i kvarnen.',
  scen: 'bilder/jul15.webp',
  lognare: true,
  personer: [bybor.rask, bybor.lund, bybor.sjoberg, bybor.ek],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'biblioteket', namn: 'Biblioteket', ikon: 'bibliotek' },
        { id: 'fiskboden', namn: 'Fiskboden', ikon: 'fiskbod' },
        { id: 'bageriet', namn: 'Bageriet', ikon: 'bageri' },
        { id: 'kvarnen', namn: 'Kvarnen', ikon: 'kvarn' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'kaffekopp', namn: 'Kaffekopp', ikon: 'kaffe' },
        { id: 'bok', namn: 'Bok', ikon: 'psalmbok' },
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
        { id: 'filt', namn: 'Filt', ikon: 'filt' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Boken var inte i biblioteket.”', av: 'rask', pastaende: inte(plats('biblioteket'), foremal('bok')) },
    { text: '”Sjöberg hade filten.”', av: 'rask', pastaende: samma(person('sjoberg'), foremal('filt')) },
    { text: '”Lund hade en lykta med sig.”', av: 'sjoberg', pastaende: samma(person('lund'), foremal('lykta')) },
    { text: '”Jag stod i bageriet.”', av: 'sjoberg', pastaende: samma(person('sjoberg'), plats('bageriet')) },
    { text: '”Filten låg i kvarnen.”', av: 'sjoberg', pastaende: samma(plats('kvarnen'), foremal('filt')) },
  ],
  brott: plats('kvarnen'),
  losning: {
    rask: { plats: 'kvarnen', foremal: 'filt' },
    lund: { plats: 'fiskboden', foremal: 'lykta' },
    sjoberg: { plats: 'bageriet', foremal: 'kaffekopp' },
    ek: { plats: 'biblioteket', foremal: 'bok' },
  },
  upplosning:
    'Rask har haft en gäst i kvarnen och vägrar säga vem. Men på kaffekoppen vid bädden sitter samma lingonsylt som i snön vid dammen.',
  tavla: { lapp: 'Lingonsylt på koppen i kvarnen', kopplar: [1, 10, 13] },
};
