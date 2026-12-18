import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma, tid } from '../fall/hjalp.ts';

export const lucka19: Fall = {
  id: 'jul19',
  nr: 19,
  titel: 'Samtalet',
  ingress: 'Någon ringde från kiosken vid midnatt.',
  scen: 'bilder/jul19.webp',
  natt: true,
  lognare: true,
  personer: [bybor.nystrom, bybor.holm, bybor.lindqvist],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'kiosken', namn: 'Telefonkiosken', ikon: 'telefon' },
        { id: 'posten', namn: 'Posten', ikon: 'post' },
        { id: 'hembygd', namn: 'Hembygdsgården', ikon: 'hembygd' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'brev', namn: 'Brev', ikon: 'brev' },
        { id: 'mynt', namn: 'Mynt', ikon: 'mynt' },
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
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
    { text: '”Holm var inte ute i gryningen.”', av: 'nystrom', pastaende: inte(person('holm'), tid('gryning')) },
    { text: '”Den med lyktan var inte ute på kvällen.”', av: 'nystrom', pastaende: inte(foremal('lykta'), tid('kvall')) },
    { text: '”Ingen var på hembygdsgården på kvällen.”', av: 'nystrom', pastaende: inte(plats('hembygd'), tid('kvall')) },
    { text: 'Holm hade ett brev med sig.', pastaende: samma(person('holm'), foremal('brev')) },
    { text: '”Jag var ute i gryningen.”', av: 'holm', pastaende: samma(person('holm'), tid('gryning')) },
    { text: '”Holm var på hembygdsgården.”', av: 'nystrom', pastaende: samma(person('holm'), plats('hembygd')) },
  ],
  brott: plats('kiosken'),
  losning: {
    nystrom: { plats: 'kiosken', foremal: 'mynt', tid: 'midnatt' },
    holm: { plats: 'posten', foremal: 'brev', tid: 'gryning' },
    lindqvist: { plats: 'hembygd', foremal: 'lykta', tid: 'kvall' },
  },
  upplosning:
    'Nyström ringde auktionshuset i Stockholm för att fråga vem som köpt Vinbergs skulder. Svaret: ingen. Skulden är betald, av en Vinberg som ska vara död.',
  tavla: { lapp: 'Auktionshuset: skulden är betald', kopplar: [17] },
};
