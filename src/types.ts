export type PageRoute = 'home' | 'fleet' | 'lab' | 'creed';

export type CatalogCategory = 'all' | 'foil' | 'hardware' | 'seawear';

export type PrototypeKey = 'hawk' | 'apex' | 'speed';

export type DisciplineKey = 'parawing' | 'wing' | 'kite';

export type FlumeVelocityKey = '15' | '20' | '28' | '35';

export type RacingRegionKey = 'all' | 'americas' | 'europe' | 'southern';

export interface CatalogItem {
  id: string;
  category: Exclude<CatalogCategory, 'all'>;
  kicker: string;
  title: string;
  price: number;
  priceLabel: string;
  description: string;
  specs?: [string, string];
  availability: string;
  image?: string;
  imageAlt?: string;
  variantOptions?: string[];
  variantLabel?: string;
}

export interface BagItem {
  key: string;
  id: string;
  title: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
  kicker: string;
}

export interface PrototypeSpec {
  id: PrototypeKey;
  label: string;
  ar: string;
  takeoff: string;
  glide: string;
  layup: string;
  status: string;
}

export interface FlumeRunData {
  cond: string;
  sc: string;
  scW: string;
  g2: string;
  g2W: string;
  g1: string;
  g1W: string;
  al: string;
  alW: string;
}
