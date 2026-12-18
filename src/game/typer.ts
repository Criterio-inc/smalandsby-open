// Fallens datamodell. Reglerna importerar aldrig något från ui/.

export type KategoriId = 'plats' | 'foremal' | 'tid';

export interface Post {
  id: string;
  namn: string;
  ikon: string;
}

export interface Kategori {
  id: KategoriId;
  namn: string;
  poster: Post[];
}

export interface Person {
  id: string;
  namn: string;
  roll: string;
  portratt?: string;
}

// Pekar ut en person, antingen direkt eller via något personen hör ihop med
export type Ref = { person: string } | { kat: KategoriId; post: string };

export type Pastaende =
  | { typ: 'samma'; a: Ref; b: Ref }
  | { typ: 'inte'; a: Ref; b: Ref };

export interface Ledtrad {
  text: string;
  // Den misstänkta som säger det. Saknas för fakta som alltid stämmer.
  av?: string;
  pastaende: Pastaende;
}

// person-id → kategori → post-id
export type Tilldelning = Record<string, Partial<Record<KategoriId, string>>>;

export interface Fall {
  id: string;
  nr: number;
  titel: string;
  ingress: string;
  scen?: string;
  // Mörk scen (natt) ger ljus rubrik
  natt?: boolean;
  personer: Person[];
  kategorier: Kategori[];
  ledtradar: Ledtrad[];
  // Den skyldige är den som hör ihop med brottet, t.ex. var vid kvarnen
  brott: Ref;
  // Om sant ljuger den skyldige i allt den säger
  lognare?: boolean;
  // Sista fallet: upplösningen leder till slutet
  final?: boolean;
  losning: Tilldelning;
  upplosning: string;
  // Lappen på anslagstavlan och vilka tidigare fall den kopplas till med röd tråd
  tavla?: { lapp: string; kopplar?: number[] };
}
