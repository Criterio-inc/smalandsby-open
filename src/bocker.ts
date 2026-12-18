// Spelets två böcker: Smålandsbys tjugo fall och julkalendern Spår i snön.
// Samma motor, men egna ord, egen tavla och eget slut.
import { allaFall } from './fall/index.ts';
import { slut } from './fall/slut.ts';
import type { Fall } from './game/typer.ts';
import { julFall } from './jul/index.ts';
import { julSlut } from './jul/slut.ts';

export interface Ord {
  fall: string; // "Fall" eller "Lucka"
  nasta: string;
  tillbaka: string; // knappen tillbaka till listan
  tavla: string;
  fraga: string; // mittlappen innan slutet
  svar: (namn: string) => string; // mittlappen efter slutet
}

export interface Bok {
  id: 'by' | 'jul';
  fall: Fall[];
  ord: Ord;
  slut: typeof slut;
  slutbild: string;
}

export const bocker: Record<Bok['id'], Bok> = {
  by: {
    id: 'by',
    fall: allaFall,
    ord: {
      fall: 'Fall',
      nasta: 'Nästa fall',
      tillbaka: 'Fallen',
      tavla: 'Anslagstavlan',
      fraga: 'Vem ligger bakom allt?',
      svar: (n) => `Det var ${n} hela tiden`,
    },
    slut,
    slutbild: 'bilder/slut-scen.webp',
  },
  jul: {
    id: 'jul',
    fall: julFall,
    ord: {
      fall: 'Lucka',
      nasta: 'Nästa lucka',
      tillbaka: 'Kalendern',
      tavla: 'Spår i snön',
      fraga: 'Vad hände vid kvarndammen?',
      svar: (n) => `Vinberg levde. ${n} gömde honom`,
    },
    slut: julSlut,
    slutbild: 'bilder/jul24.webp',
  },
};
