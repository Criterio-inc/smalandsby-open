import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma, tid } from './hjalp.ts';

export const fall15: Fall = {
  id: 'breven',
  nr: 15,
  titel: 'Breven på vinden',
  ingress: 'Någon har läst gamla brev på vinden.',
  scen: 'bilder/fall15-scen.webp',
  personer: [bybor.ek, bybor.holm, bybor.nystrom],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'posten', namn: 'Posten', ikon: 'post' },
        { id: 'prastgarden', namn: 'Prästgården', ikon: 'prastgard' },
        { id: 'vinden', namn: 'Vinden', ikon: 'vind' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'brev', namn: 'Brev', ikon: 'brev' },
        { id: 'forstoringsglas', namn: 'Förstoringsglas', ikon: 'forstoringsglas' },
        { id: 'nycklar', namn: 'Järnnyckel', ikon: 'nyckel' },
      ],
    },
    {
      id: 'tid',
      namn: 'Tid',
      poster: [
        { id: 'morgon', namn: 'Morgon', ikon: 'morgon' },
        { id: 'eftermiddag', namn: 'Eftermiddag', ikon: 'eftermiddag' },
        { id: 'kvall', namn: 'Kväll', ikon: 'kvall' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Ingen var uppe på vinden på morgonen.”', av: 'holm', pastaende: inte(plats('vinden'), tid('morgon')) },
    { text: 'Breven blev inte sorterade på eftermiddagen.', pastaende: inte(foremal('brev'), tid('eftermiddag')) },
    { text: 'Förstoringsglaset användes inte på kvällen.', pastaende: inte(foremal('forstoringsglas'), tid('kvall')) },
    { text: '”Nyström kom inte förrän på kvällen.”', av: 'holm', pastaende: samma(person('nystrom'), tid('kvall')) },
    { text: '”Nyström satt i prästgården.”', av: 'holm', pastaende: samma(person('nystrom'), plats('prastgarden')) },
    { text: '”Holm hade händerna fulla av brev.”', av: 'ek', pastaende: samma(person('holm'), foremal('brev')) },
  ],
  brott: plats('vinden'),
  losning: {
    ek: { plats: 'vinden', foremal: 'forstoringsglas', tid: 'eftermiddag' },
    holm: { plats: 'posten', foremal: 'brev', tid: 'morgon' },
    nystrom: { plats: 'prastgarden', foremal: 'nycklar', tid: 'kvall' },
  },
  upplosning:
    'Ek läste breven med förstoringsglas hela eftermiddagen. Nyströms farmor skrev 1920 att kistan flyttats ”till föreningens vind, där ingen letar”.',
  tavla: { lapp: 'Kistan flyttades till hembygdsgården 1920', kopplar: [14, 10] },
};
