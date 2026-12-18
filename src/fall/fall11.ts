import type { Fall } from '../game/typer.ts';
import { bybor } from './bybor.ts';
import { foremal, inte, person, plats, samma } from './hjalp.ts';

export const fall11: Fall = {
  id: 'kryptan',
  nr: 11,
  titel: 'Gången under kyrkan',
  ingress: 'Någon har brutit upp luckan till kryptan.',
  scen: 'bilder/fall11-scen.webp',
  personer: [bybor.lindqvist, bybor.berglund, bybor.lund, bybor.ek],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'kryptan', namn: 'Kryptan', ikon: 'krypta' },
        { id: 'sakristian', namn: 'Sakristian', ikon: 'sakristia' },
        { id: 'strand', namn: 'Strandkanten', ikon: 'strand' },
        { id: 'torget', namn: 'Torget', ikon: 'torg' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'lykta', namn: 'Lykta', ikon: 'lykta' },
        { id: 'hammare', namn: 'Hammare', ikon: 'hammare' },
        { id: 'karta', namn: 'Karta', ikon: 'karta' },
        { id: 'forstoringsglas', namn: 'Förstoringsglas', ikon: 'forstoringsglas' },
      ],
    },
  ],
  ledtradar: [
    { text: 'Lund grävde vid strandkanten igen.', pastaende: samma(person('lund'), plats('strand')) },
    { text: '”Den med förstoringsglaset stod på torget och läste anslagen.”', av: 'berglund', pastaende: samma(plats('torget'), foremal('forstoringsglas')) },
    { text: '”Ek hade sitt förstoringsglas med sig.”', av: 'lund', pastaende: samma(person('ek'), foremal('forstoringsglas')) },
    { text: '”Den som bar lyktan var inte nere i kryptan.”', av: 'ek', pastaende: inte(plats('kryptan'), foremal('lykta')) },
    { text: '”Lund hade kartan med sig, den gamla kopian.”', av: 'berglund', pastaende: samma(person('lund'), foremal('karta')) },
    { text: '”Berglund gick aldrig ner i kryptan.”', av: 'lund', pastaende: inte(person('berglund'), plats('kryptan')) },
  ],
  brott: plats('kryptan'),
  losning: {
    lindqvist: { plats: 'kryptan', foremal: 'hammare' },
    berglund: { plats: 'sakristian', foremal: 'lykta' },
    lund: { plats: 'strand', foremal: 'karta' },
    ek: { plats: 'torget', foremal: 'forstoringsglas' },
  },
  upplosning:
    'Lindqvist bröt upp luckan med en hammare. Under kyrkan går en smal gång, och den leder rakt mot ån och kvarnen.',
  tavla: { lapp: 'En gång leder från kryptan mot kvarnen', kopplar: [1, 9] },
};
