import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka10: Fall = {
  id: 'jul10',
  nr: 10,
  titel: 'Granen utan lov',
  ingress: 'Någon fällde en gran utan lov.',
  scen: 'bilder/jul10.webp',
  personer: [bybor.rask, bybor.lund, bybor.lindqvist, bybor.dahl],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'skolan', namn: 'Skolan', ikon: 'skola' },
        { id: 'kvarnen', namn: 'Kvarnen', ikon: 'kvarn' },
        { id: 'skogen', namn: 'Skogen', ikon: 'skog' },
        { id: 'prastgarden', namn: 'Prästgården', ikon: 'prastgard' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'psalmbok', namn: 'Psalmbok', ikon: 'psalmbok' },
        { id: 'yxa', namn: 'Yxa', ikon: 'yxa' },
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
        { id: 'kalke', namn: 'Kälke', ikon: 'pulka' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Den som var i skogen hade en yxa.”', av: 'dahl', pastaende: samma(plats('skogen'), foremal('yxa')) },
    { text: '”Lund var nere vid kvarnen.”', av: 'dahl', pastaende: samma(person('lund'), plats('kvarnen')) },
    { text: '”Jag var inte i skolan.”', av: 'rask', pastaende: inte(person('rask'), plats('skolan')) },
    { text: 'Det lyste från en lykta i skolan.', pastaende: samma(plats('skolan'), foremal('lykta')) },
    { text: '”Jag hade min psalmbok med mig.”', av: 'dahl', pastaende: samma(person('dahl'), foremal('psalmbok')) },
  ],
  brott: foremal('yxa'),
  losning: {
    rask: { plats: 'skogen', foremal: 'yxa' },
    lund: { plats: 'kvarnen', foremal: 'kalke' },
    lindqvist: { plats: 'skolan', foremal: 'lykta' },
    dahl: { plats: 'prastgarden', foremal: 'psalmbok' },
  },
  upplosning:
    'Rask fällde granen och drog den till kvarnen. Hon säger att den är till henne själv. Men varför ställer man en julgran i en kvarn där ingen bor?',
  tavla: { lapp: 'En julgran i den tomma kvarnen', kopplar: [3, 7] },
};
