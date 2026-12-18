import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, person, plats, samma, tid } from '../fall/hjalp.ts';

export const lucka07: Fall = {
  id: 'jul07',
  nr: 7,
  titel: 'Vaken i isen',
  ingress: 'Någon sågade en vak i skridskobanan.',
  scen: 'bilder/jul07.webp',
  natt: true,
  personer: [bybor.sjoberg, bybor.lund, bybor.dahl],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'bryggan', namn: 'Bryggan', ikon: 'brygga' },
        { id: 'isen', namn: 'Isen', ikon: 'strand' },
        { id: 'kyrkan', namn: 'Kyrkan', ikon: 'kyrka' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'kikare', namn: 'Kikare', ikon: 'kikare' },
        { id: 'sag', namn: 'Såg', ikon: 'yxa' },
        { id: 'termos', namn: 'Termos', ikon: 'termos' },
      ],
    },
    {
      id: 'tid',
      namn: 'Tid',
      poster: [
        { id: 'gryning', namn: 'Gryning', ikon: 'gryning' },
        { id: 'middag', namn: 'Middag', ikon: 'middag' },
        { id: 'kvall', namn: 'Kväll', ikon: 'kvall' },
      ],
    },
  ],
  ledtradar: [
    { text: 'Sågen användes i gryningen.', pastaende: samma(foremal('sag'), tid('gryning')) },
    { text: '”Den som stod på bryggan hade en kikare.”', av: 'sjoberg', pastaende: samma(plats('bryggan'), foremal('kikare')) },
    { text: '”Jag var ute på isen och åkte skridskor.”', av: 'sjoberg', pastaende: samma(person('sjoberg'), plats('isen')) },
    { text: '”Den med termosen kom på kvällen.”', av: 'sjoberg', pastaende: samma(foremal('termos'), tid('kvall')) },
    { text: '”Dahl hade sin termos med sig.”', av: 'lund', pastaende: samma(person('dahl'), foremal('termos')) },
  ],
  brott: plats('isen'),
  losning: {
    sjoberg: { plats: 'isen', foremal: 'sag', tid: 'gryning' },
    lund: { plats: 'bryggan', foremal: 'kikare', tid: 'middag' },
    dahl: { plats: 'kyrkan', foremal: 'termos', tid: 'kvall' },
  },
  upplosning:
    'Sjöberg sågade vaken för att kyla julmusten till luciafesten och glömde varningsflaggan. På isen såg han färska kängspår, på väg mot kvarnen.',
  tavla: { lapp: 'Färska kängspår över isen mot kvarnen', kopplar: [1, 5] },
};
