import type { Fall } from '../game/typer.ts';
import { bybor } from '../fall/bybor.ts';
import { foremal, inte, person, plats, samma } from '../fall/hjalp.ts';

export const lucka05: Fall = {
  id: 'jul05',
  nr: 5,
  titel: 'Snölyktorna',
  ingress: 'Någon blåste ut skolgårdens snölyktor.',
  scen: 'bilder/jul05.webp',
  natt: true,
  personer: [bybor.lindqvist, bybor.ek, bybor.holm],
  kategorier: [
    {
      id: 'plats',
      namn: 'Plats',
      poster: [
        { id: 'skolgarden', namn: 'Skolgården', ikon: 'skola' },
        { id: 'torget', namn: 'Torget', ikon: 'torg' },
        { id: 'biblioteket', namn: 'Biblioteket', ikon: 'bibliotek' },
      ],
    },
    {
      id: 'foremal',
      namn: 'Föremål',
      poster: [
        { id: 'termos', namn: 'Termos', ikon: 'termos' },
        { id: 'kikare', namn: 'Kikare', ikon: 'kikare' },
        { id: 'tandstickor', namn: 'Tändstickor', ikon: 'flamma' },
      ],
    },
  ],
  ledtradar: [
    { text: '”Jag hade kikaren med mig, som vanligt.”', av: 'lindqvist', pastaende: samma(person('lindqvist'), foremal('kikare')) },
    { text: '”Den som satt i biblioteket hade en termos.”', av: 'ek', pastaende: samma(plats('biblioteket'), foremal('termos')) },
    { text: '”Holm hade ingen termos, hon frös om händerna.”', av: 'lindqvist', pastaende: inte(person('holm'), foremal('termos')) },
    { text: '”Jag stod på skolgården och tittade på stjärnorna.”', av: 'lindqvist', pastaende: samma(person('lindqvist'), plats('skolgarden')) },
  ],
  brott: plats('skolgarden'),
  losning: {
    lindqvist: { plats: 'skolgarden', foremal: 'kikare' },
    ek: { plats: 'biblioteket', foremal: 'termos' },
    holm: { plats: 'torget', foremal: 'tandstickor' },
  },
  upplosning:
    'Lindqvist blåste ut lyktorna för att se bättre i mörkret. Han hade sett ett ljus flytta sig inne i den tomma kvarnen, och med kikaren såg han det igen.',
  tavla: { lapp: 'Ljus i den tomma kvarnen om nätterna', kopplar: [1] },
};
