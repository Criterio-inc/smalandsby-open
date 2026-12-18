import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, person, plats, samma } from './hjalp.ts';

export const fall07: Fall = {
  id: 'sockenboken',
  nr: 7,
  titel: 'Sockenboken',
  ingress: 'Sockenboken är borta ur kassaskåpet.',
  scen: 'bilder/fall07-scen.webp',
  natt: true,
  lognare: true,
  personer: [bybor.ek, bybor.nystrom, bybor.rask, bybor.lindqvist],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'biblioteket', namn: 'Biblioteket', ikon: 'bibliotek' },
        { id: 'skolan', namn: 'Skolan', ikon: 'skola' },
        { id: 'kvarnen', namn: 'Kvarnen', ikon: 'kvarn' },
        { id: 'prastgarden', namn: 'Prästgården', ikon: 'prastgard' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'sockenbok', namn: 'Sockenbok', ikon: 'sockenbok' },
        { id: 'nycklar', namn: 'Nycklar', ikon: 'nyckel' },
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
        { id: 'spade', namn: 'Spade', ikon: 'spade' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Lindqvist gick förbi med boken under armen.”', av: 'rask', pastaende: samma(person('lindqvist'), foremal('sockenbok')) },
    { text: '”Jag låste biblioteket med mina egna nycklar.”', av: 'ek', pastaende: samma(person('ek'), foremal('nycklar')) },
    { text: '”Jag satt i prästgården och stickade hela kvällen.”', av: 'nystrom', pastaende: samma(person('nystrom'), plats('prastgarden')) },
    { text: '”Jag var hemma vid kvarnen hela kvällen.”', av: 'rask', pastaende: samma(person('rask'), plats('kvarnen')) },
    { text: '”Lindqvist hade lera ända upp till knäna när han kom hem.”', av: 'ek', pastaende: samma(person('lindqvist'), foremal('spade')) },
    { text: '”Ek satt kvar i biblioteket, jag såg ljuset i hennes fönster.”', av: 'nystrom', pastaende: samma(person('ek'), plats('biblioteket')) },
  ],
  brott: foremal('sockenbok'),
  losning: {
    ek: { plats: 'biblioteket', foremal: 'nycklar' },
    nystrom: { plats: 'prastgarden', foremal: 'lykta' },
    rask: { plats: 'skolan', foremal: 'sockenbok' },
    lindqvist: { plats: 'kvarnen', foremal: 'spade' },
  },
  upplosning:
    'Rask tog boken för att skydda kvarnen. Hennes familj har malt säd där i sex generationer, och nu gräver halva byn i hennes strandkant. I skolans tomma klassrum läste hon sidan om 1709. Där står ett namn hon inte väntat sig.',
  tavla: { lapp: 'Sockenboken nämner ett oväntat namn', kopplar: [1, 2] },
};
