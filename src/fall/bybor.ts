import type { Person } from '../game/typer.ts';

// Byborna återkommer mellan fallen. Porträtt saknas än för de flesta, då visas initialen.
export const bybor = {
  berglund: { id: 'berglund', namn: 'Berglund', roll: 'kantor', portratt: 'bilder/berglund.webp' },
  lund: { id: 'lund', namn: 'Lund', roll: 'fiskhandlare', portratt: 'bilder/lund.webp' },
  ek: { id: 'ek', namn: 'Ek', roll: 'bibliotekarie', portratt: 'bilder/ek.webp' },
  holm: { id: 'holm', namn: 'Holm', roll: 'postmästare', portratt: 'bilder/holm.webp' },
  lindqvist: { id: 'lindqvist', namn: 'Lindqvist', roll: 'skollärare', portratt: 'bilder/lindqvist.webp' },
  sjoberg: { id: 'sjoberg', namn: 'Sjöberg', roll: 'bagare', portratt: 'bilder/sjoberg.webp' },
  rask: { id: 'rask', namn: 'Rask', roll: 'mjölnare', portratt: 'bilder/rask.webp' },
  nystrom: { id: 'nystrom', namn: 'Nyström', roll: 'kyrkvärd', portratt: 'bilder/nystrom.webp' },
  dahl: { id: 'dahl', namn: 'Dahl', roll: 'kyrkoherde', portratt: 'bilder/dahl.webp' },
} satisfies Record<string, Person>;
