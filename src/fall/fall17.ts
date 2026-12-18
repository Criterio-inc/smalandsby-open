import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma, tid } from './hjalp.ts';

export const fall17: Fall = {
  id: 'fotot',
  nr: 17,
  titel: 'Det försvunna fotot',
  ingress: 'Ett gammalt foto saknas på hembygdsgården.',
  scen: 'bilder/fall17-scen.webp',
  personer: [bybor.lund, bybor.lindqvist, bybor.berglund],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'hembygd', namn: 'Hembygdsgården', ikon: 'hembygd' },
        { id: 'skolan', namn: 'Skolan', ikon: 'skola' },
        { id: 'bryggan', namn: 'Bryggan', ikon: 'brygga' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'foto', namn: 'Fotografi', ikon: 'foto' },
        { id: 'paraply', namn: 'Paraply', ikon: 'paraply' },
        { id: 'penna', namn: 'Penna', ikon: 'penna' },
      ],
    },
    {
      id: 'tid',
      namn: 'Tid',
      poster: [
        { id: 'morgon', namn: 'Morgon', ikon: 'morgon' },
        { id: 'middag', namn: 'Middag', ikon: 'middag' },
        { id: 'kvall', namn: 'Kväll', ikon: 'kvall' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Jag var inte nere vid bryggan.”', av: 'lindqvist', pastaende: inte(person('lindqvist'), plats('bryggan')) },
    { text: '”Den som skrev med pennan gjorde det på morgonen.”', av: 'lund', pastaende: samma(foremal('penna'), tid('morgon')) },
    { text: '”Paraplyet kom fram vid middagstid.”', av: 'lund', pastaende: samma(foremal('paraply'), tid('middag')) },
    { text: 'Pennan låg kvar i skolan.', pastaende: samma(plats('skolan'), foremal('penna')) },
    { text: '”Lund kom förbi först på kvällen.”', av: 'berglund', pastaende: samma(person('lund'), tid('kvall')) },
    { text: '”Den som stod på bryggan var där vid middagstid.”', av: 'lund', pastaende: samma(plats('bryggan'), tid('middag')) },
  ],
  brott: foremal('foto'),
  losning: {
    lund: { plats: 'hembygd', foremal: 'foto', tid: 'kvall' },
    lindqvist: { plats: 'skolan', foremal: 'penna', tid: 'morgon' },
    berglund: { plats: 'bryggan', foremal: 'paraply', tid: 'middag' },
  },
  upplosning:
    'Lund tog fotot från väggen för att visa de andra. Det är taget 1920, när föreningen bildades. Nyströms farmor står bredvid en kista, och kistan står kvar på hembygdsgården.',
  tavla: { lapp: 'Fotot från 1920 visar kistan', kopplar: [15] },
};
