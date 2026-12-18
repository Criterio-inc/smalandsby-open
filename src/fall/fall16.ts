import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma } from './hjalp.ts';

export const fall16: Fall = {
  id: 'silvret',
  nr: 16,
  titel: 'Silvret i Växjö',
  ingress: 'En silverbägare har dykt upp i Växjö.',
  scen: 'bilder/fall16-scen.webp',
  personer: [bybor.dahl, bybor.lund, bybor.sjoberg, bybor.rask],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'stationen', namn: 'Stationen', ikon: 'station' },
        { id: 'kvarnen', namn: 'Kvarnen', ikon: 'kvarn' },
        { id: 'torget', namn: 'Torget', ikon: 'torg' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'termos', namn: 'Termos', ikon: 'termos' },
        { id: 'paket', namn: 'Paket', ikon: 'paket' },
        { id: 'hink', namn: 'Hink', ikon: 'hink' },
        { id: 'korg', namn: 'Korg', ikon: 'korg' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Den som var i kyrkan bar en korg.”', av: 'sjoberg', pastaende: samma(plats('kyrkan'), foremal('korg')) },
    { text: '”På torget stod någon med en hink.”', av: 'rask', pastaende: samma(plats('torget'), foremal('hink')) },
    { text: 'Lund var inte på stationen.', pastaende: inte(person('lund'), plats('stationen')) },
    { text: '”Jag var hemma vid kvarnen.”', av: 'rask', pastaende: samma(person('rask'), plats('kvarnen')) },
    { text: '”Den som var vid kvarnen hade en termos.”', av: 'sjoberg', pastaende: samma(plats('kvarnen'), foremal('termos')) },
    { text: '”Sjöberg bar sin korg som vanligt.”', av: 'rask', pastaende: samma(person('sjoberg'), foremal('korg')) },
  ],
  brott: foremal('paket'),
  losning: {
    dahl: { plats: 'stationen', foremal: 'paket' },
    lund: { plats: 'torget', foremal: 'hink' },
    sjoberg: { plats: 'kyrkan', foremal: 'korg' },
    rask: { plats: 'kvarnen', foremal: 'termos' },
  },
  upplosning:
    'Dahl skickade bägaren till antikvarien Vinberg, men bara för att få den värderad. Hon hade hittat den i en låda märkt ”N” i sakristian. Den hör till sockenkistan.',
  tavla: { lapp: 'Kistans silver har dykt upp', kopplar: [8, 15] },
};
