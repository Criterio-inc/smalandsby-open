import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka14: Fall = {
  id: 'jul14',
  nr: 14,
  titel: 'Gästboken',
  ingress: 'En sida är utriven ur gästboken.',
  scen: 'bilder/jul14.webp',
  personer: [bybor.nystrom, bybor.dahl, bybor.lund],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'pensionatet', namn: 'Pensionatet', ikon: 'pensionat' },
        { id: 'stationen', namn: 'Stationen', ikon: 'station' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'penna', namn: 'Penna', ikon: 'penna' },
        { id: 'nycklar', namn: 'Nycklar', ikon: 'nyckel' },
        { id: 'termos', namn: 'Termos', ikon: 'termos' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Den som var på pensionatet skrev med en penna.”', av: 'nystrom', pastaende: samma(plats('pensionatet'), foremal('penna')) },
    { text: 'Dahl hade ingen penna.', pastaende: inte(person('dahl'), foremal('penna')) },
    { text: 'Nycklarna hängde i kyrkan.', pastaende: samma(plats('kyrkan'), foremal('nycklar')) },
    { text: 'Lund var inte på stationen.', pastaende: inte(person('lund'), plats('stationen')) },
    { text: 'Lund hade ingen penna.', pastaende: inte(person('lund'), foremal('penna')) },
  ],
  brott: plats('pensionatet'),
  losning: {
    nystrom: { plats: 'pensionatet', foremal: 'penna' },
    dahl: { plats: 'stationen', foremal: 'termos' },
    lund: { plats: 'kyrkan', foremal: 'nycklar' },
  },
  upplosning:
    'Nyström rev ut sidan där Vinberg skrivit in sig, för hon skämdes över att ha hyrt ut tomtedräkten till honom. På baksidan stod: ”Kvarnen. Nyckeln under stenen.”',
  tavla: { lapp: 'Kvarnen, nyckeln under stenen', kopplar: [1, 8] },
};
