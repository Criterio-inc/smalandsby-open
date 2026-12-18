// Julkalenderns datumspärr: hur många luckor är öppna en viss dag?
// December: lucka 1 till dagens datum (högst 24). Januari–februari: alla, för den som spelar i efterhand.
// Övriga månader: inga, kalendern väntar på nästa december.
export const ANTAL_LUCKOR = 24;

export function oppnaLuckor(idag: Date): number {
  const manad = idag.getMonth();
  if (manad === 11) return Math.min(idag.getDate(), ANTAL_LUCKOR);
  if (manad <= 1) return ANTAL_LUCKOR;
  return 0;
}

// Datumet då en lucka öppnas, för texten på en stängd lucka
export function luckansDatum(nr: number): string {
  return `${nr} december`;
}
