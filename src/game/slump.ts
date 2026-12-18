// Seedad slump (mulberry32) så att samma frö alltid ger samma följd

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function blanda<T>(lista: readonly T[], slump: () => number): T[] {
  const ut = [...lista];
  for (let i = ut.length - 1; i > 0; i--) {
    const j = Math.floor(slump() * (i + 1));
    [ut[i], ut[j]] = [ut[j], ut[i]];
  }
  return ut;
}
