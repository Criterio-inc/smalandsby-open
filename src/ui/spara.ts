// Framsteg per fall i telefonen. Webbläsaren kan neka lagring, så allt är frivilligt.
import type { Anteckningar } from '../game/anteckningar.ts';

export interface Sparat {
  anteckningar: Anteckningar;
  ledtrad: number;
  lost: boolean;
}

const nyckel = (fallId: string) => `smalandsby:fall:${fallId}`;

export function las(fallId: string): Sparat | undefined {
  try {
    const s = localStorage.getItem(nyckel(fallId));
    return s ? (JSON.parse(s) as Sparat) : undefined;
  } catch {
    return undefined;
  }
}

export function spara(fallId: string, data: Sparat): void {
  try {
    localStorage.setItem(nyckel(fallId), JSON.stringify(data));
  } catch {
    // Privat läge eller full lagring: spelet fungerar ändå
  }
}

// Enkla ja/nej-flaggor, t.ex. om instruktionerna har visats
export function flagga(namn: string): boolean {
  try {
    return localStorage.getItem(`smalandsby:${namn}`) === '1';
  } catch {
    return false;
  }
}

export function satFlagga(namn: string): void {
  try {
    localStorage.setItem(`smalandsby:${namn}`, '1');
  } catch {
    // Spelet fungerar ändå
  }
}

export function raderaFlagga(namn: string): void {
  try {
    localStorage.removeItem(`smalandsby:${namn}`);
  } catch {
    // Spelet fungerar ändå
  }
}
