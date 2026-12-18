import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma, tid } from './hjalp.ts';

export const fall19: Fall = {
  id: 'garden',
  nr: 19,
  titel: 'Natten på Nyströms gård',
  ingress: 'Någon smög in i Nyströms källare i natt.',
  scen: 'bilder/fall19-scen.webp',
  natt: true,
  personer: [bybor.holm, bybor.rask, bybor.dahl],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'kvarnen', namn: 'Kvarnen', ikon: 'kvarn' },
        { id: 'nystromska', namn: 'Nyströms gård', ikon: 'gard' },
        { id: 'prastgarden', namn: 'Prästgården', ikon: 'prastgard' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'korg', namn: 'Korg', ikon: 'korg' },
        { id: 'ficklampa', namn: 'Ficklampa', ikon: 'ficklampa' },
        { id: 'psalmbok', namn: 'Psalmbok', ikon: 'psalmbok' },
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
    { text: '”Den som satt i prästgården läste i psalmboken.”', av: 'dahl', pastaende: samma(plats('prastgarden'), foremal('psalmbok')) },
    { text: 'Holm var ute vid midnatt.', pastaende: samma(person('holm'), tid('midnatt')) },
    { text: '”Dahl gick hem tidigt på kvällen.”', av: 'holm', pastaende: samma(person('dahl'), tid('kvall')) },
    { text: '”Jag har ingen ficklampa.”', av: 'dahl', pastaende: inte(person('dahl'), foremal('ficklampa')) },
    { text: 'Rask var inte på Nyströms gård.', pastaende: inte(person('rask'), plats('nystromska')) },
    { text: '”Ingen var i prästgården i gryningen.”', av: 'holm', pastaende: inte(plats('prastgarden'), tid('gryning')) },
    { text: '”Jag lånade aldrig någon ficklampa.”', av: 'rask', pastaende: inte(person('rask'), foremal('ficklampa')) },
  ],
  brott: plats('nystromska'),
  losning: {
    holm: { plats: 'nystromska', foremal: 'ficklampa', tid: 'midnatt' },
    rask: { plats: 'kvarnen', foremal: 'korg', tid: 'gryning' },
    dahl: { plats: 'prastgarden', foremal: 'psalmbok', tid: 'kvall' },
  },
  upplosning:
    'Holm lyste med ficklampan bakom vedtraven i Nyströms källare. Där stod sockenkistan, nyputsad och med en adresslapp till ett auktionshus i Stockholm.',
  tavla: { lapp: 'Kistan står i Nyströms källare', kopplar: [18, 13] },
};
