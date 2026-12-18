// Ikoner för platser och föremål: egna där lucide saknar motiv, annars lucide
import {
  Axe, Bed, Bridge, Cherry, Coins, Crown, Flame, FlameKindling, Gift, Ham, Luggage, MountainSnow, Phone, Scissors, Shirt, Snowflake, Star, TreePine,
  Cookie, Fish, Wallet, Wine, Archive, BedDouble, Camera, CloudSun, Coffee, Flashlight, Moon, Package, ReceiptText, Sun, Sunrise, Sunset, Vault, Warehouse, Fence, BellRing, Bike, Binoculars, BookLock, BookOpen, Church, DoorClosed, Feather, Hammer, MailOpen, Map, Pickaxe, ScrollText, Search, Croissant, FishingRod, Hand, House, KeyRound, Landmark, Library, Mail,
  Sailboat, School, Shovel, ShoppingBasket, Store, Tombstone, TrainFront, Umbrella, createElement,
} from 'lucide';

const egna: Record<string, string> = {
  kyrka: '<path d="M12 2v4M10 4h4M6 22V11l6-5 6 5v11M10 22v-5a2 2 0 0 1 4 0v5"/>',
  ankare: '<circle cx="12" cy="5" r="2"/><path d="M12 7v14M8 10h8M5 14c0 4 3 7 7 7s7-3 7-7"/>',
  kvarn: '<path d="M3 12 12 4l9 8M5 10v10h8"/><circle cx="16" cy="17" r="4"/><path d="M16 13v8M12 17h8M13.2 14.2l5.6 5.6M18.8 14.2l-5.6 5.6"/>',
  ljus: '<path d="M12 2c1.2 1.6 1.2 3 0 4-1.2-1-1.2-2.4 0-4zM10 8h4v9h-4zM7 21h10M12 17v4"/>',
  ara: '<path d="M5 21 15.5 10.5"/><path d="M14 7.5c1.5-3 4.5-5 6.5-4 1 2-1 5-4 6.5z"/>',
  kniv: '<path d="M4 20 16.5 7.5c1-1 3.5-3 4.5-2s-1 3.5-2 4.5L6.5 22.5M4 20l2.5 2.5"/>',
  stege: '<path d="M8 2v20M16 2v20M8 6h8M8 11h8M8 16h8"/>',
  lykta: '<path d="M10 3h4M12 3V1M8 6h8l-1 2v9l1 2H8l1-2V8z"/><path d="M12 10c1 1.2 1 2.6 0 3.6-1-1-1-2.4 0-3.6zM7 22h10"/>',
  strand: '<path d="M2 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M2 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M2 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>',
  hink: '<path d="M5 8h14l-2 13H7zM5 8a7 5 0 0 1 14 0"/>',
  termos: '<rect x="8" y="5" width="8" height="16" rx="2"/><path d="M9 2h6v3H9zM8 10h8"/>',
};

const lucideIkoner = {
  bageri: Croissant, post: Mail, skola: School, cykel: Bike, korg: ShoppingBasket, paraply: Umbrella,
  klocktorn: BellRing, kyrkogard: Tombstone, prastgard: House, nyckel: KeyRound, bibliotek: Library,
  torg: Store, station: TrainFront, kikare: Binoculars, handskar: Hand, brygga: Sailboat, spade: Shovel,
  fiskespo: FishingRod, hembygd: Landmark, sockenbok: BookLock, pensionat: BedDouble, forstoringsglas: Search,
  karta: Map, hacka: Pickaxe, psalmbok: BookOpen, arkiv: Archive, dagbok: ScrollText, brev: MailOpen, penna: Feather,
  krypta: DoorClosed, sakristia: Church, hammare: Hammer, gryning: Sunrise, morgon: Coffee, middag: Sun,
  eftermiddag: CloudSun, kvall: Sunset, midnatt: Moon, paket: Package, foto: Camera, ficklampa: Flashlight,
  fraktsedel: ReceiptText, valv: Vault, vind: Warehouse, gard: Fence, glogg: Wine, pepparkaka: Cookie,
  skrin: Wallet, fiskbod: Fish, sax: Scissors, halmstjarna: Star, krona: Crown, yxa: Axe, resvaska: Luggage,
  telefon: Phone, flamma: Flame, brasa: FlameKindling, filt: Bed, backe: MountainSnow, tomtefigur: Gift, mynt: Coins,
  skinka: Ham, sylt: Cherry, bro: Bridge, skog: TreePine, lutfisk: Fish, pulka: Snowflake, handduk: Shirt, kaffe: Coffee,
};

// Bildadresser görs absoluta, annars tolkas url() i en CSS-variabel relativt stilmallen
export const bildUrl = (src: string) => new URL(src, document.baseURI).href;

export function ikon(namn: string, klass = 'ikon'): string {
  const l = lucideIkoner[namn as keyof typeof lucideIkoner];
  if (l) {
    const el = createElement(l, { 'stroke-width': 1.6, class: klass, 'aria-hidden': 'true' });
    return el.outerHTML;
  }
  return `<svg viewBox="0 0 24 24" class="${klass}" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${egna[namn] ?? ''}</g></svg>`;
}
