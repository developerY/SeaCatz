import {
  CatalogItem,
  FlumeRunData,
  FlumeVelocityKey,
  PrototypeKey,
  PrototypeSpec,
  RacingRegionKey,
} from '../types';

export const IMAGES = {
  heroHydrofoilSwell: '/src/assets/images/hero_hydrofoil_swell_1796331119717.jpg',
  seawearApparel: '/src/assets/images/seawear_apparel_1796331119953.jpg',
  kelpForestSunlight: '/src/assets/images/kelp_forest_sunlight_1796331120578.jpg',
  carbonFoilWing: '/src/assets/images/carbon_foil_wing_1796331121564.jpg',
  racingSailboatFoiling: '/src/assets/images/racing_sailboat_foiling_1796331121387.jpg',
} as const;

export const PROTOTYPE_SPECS: Record<PrototypeKey, PrototypeSpec> = {
  hawk: {
    id: 'hawk',
    label: 'Hawk-X 850',
    ar: '9.8 High-AR',
    takeoff: '7.2 kts early lift',
    glide: '14.2 : 1 Downwind',
    layup: 'P1 Autoclave Pre-preg',
    status: 'OPTIMAL',
  },
  apex: {
    id: 'apex',
    label: 'Apex 1050',
    ar: '8.4 Mid-AR',
    takeoff: '6.2 kts sub-planing',
    glide: '12.6 : 1 All-Water',
    layup: 'Toray T1100 + M40J',
    status: 'CRUISE',
  },
  speed: {
    id: 'speed',
    label: 'SpeedGT 620',
    ar: '11.2 Race-AR',
    takeoff: '10.4 kts high-load',
    glide: '15.8 : 1 Velocity',
    layup: 'HM Carbon + Ti Core',
    status: '38.4 KTS',
  },
};

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'parawing-gen4',
    category: 'foil',
    kicker: 'DOWNWIND • 1.4L PACK',
    title: 'Parawing Gen-4',
    price: 1299,
    priceLabel: '$1,299',
    description:
      'Boomless downwind propulsion with Teijin 28g Ripstop canopy, Dyneema SK99 bridles, and 100% zero-drag spill.',
    specs: ['Wind: 10–35 kts', 'Stow: Belt Pack'],
    availability: 'IN STOCK',
    variantLabel: 'Canopy Size',
    variantOptions: ['3.2m² Gale', '4.2m² All-Ocean', '5.1m² Light Wind'],
  },
  {
    id: 'wing-foil-pro',
    category: 'foil',
    kicker: 'ALL-WATER • 3.5–6.0M',
    title: 'Wing Foil Pro Complete',
    price: 2450,
    priceLabel: '$2,450',
    description:
      '85cm/92cm HM M40J mast, monocoque carbon handles, and 650–1150cm² high-aspect front wing for effortless pump cadence.',
    specs: ['Wing: 650–1150cm²', 'Mast: 85/92cm'],
    availability: 'IN STOCK',
    variantLabel: 'Front Wing + Mast',
    variantOptions: ['850cm² / 85cm', '1050cm² / 85cm', '650cm² / 92cm'],
  },
  {
    id: 'kite-foil-gt',
    category: 'foil',
    kicker: 'RACE • 38.4 KTS TOP',
    title: 'Kite Foil GT Race',
    price: 2890,
    priceLabel: '$2,890',
    description:
      '102cm thin-taper race mast and titanium micro-sleeve fuselage (0.014 Cd) with +45% cavitation margin at 35+ knots.',
    specs: ['Drag: 0.014 Cd', 'Mast: 102cm'],
    availability: 'PRE-ORDER',
    variantLabel: 'Race Setup',
    variantOptions: ['620cm² / 102cm', '560cm² / 102cm'],
  },
  {
    id: 't1100-mast',
    category: 'hardware',
    kicker: '7-BAR AUTOCLAVE',
    title: 'Toray T1100 Carbon Mast',
    price: 1150,
    priceLabel: '$1,150',
    description:
      'Zero-flex monocoque carbon mast (1.2°/100Nm) with silica hydro-matte finish in 80, 85, 92, and 102cm heights.',
    availability: 'IN STOCK',
    image: IMAGES.carbonFoilWing,
    imageAlt: 'Toray T1100 carbon hydrofoil wing and Grade 5 titanium fuselage',
    variantLabel: 'Mast Height',
    variantOptions: ['80 cm', '85 cm', '92 cm', '102 cm'],
  },
  {
    id: 'ti-fuselage',
    category: 'hardware',
    kicker: '290G • ZERO CORROSION',
    title: 'Grade 5 Titanium Fuselage',
    price: 680,
    priceLabel: '$680',
    description:
      'CNC-milled aerospace titanium eliminates galvanic corrosion. Available in 68cm, 74cm, and 80cm with Torx T30 titanium fasteners.',
    specs: ['Weight: 290g', 'Salt: 100% Immune'],
    availability: 'IN STOCK',
    variantLabel: 'Fuselage Length',
    variantOptions: ['68 cm', '74 cm', '80 cm'],
  },
  {
    id: 'seawear-kit',
    category: 'seawear',
    kicker: 'SEACATZ SEAWEAR',
    title: 'SeaWear Storm & Sun Kit',
    price: 240,
    priceLabel: '$240',
    description:
      'DeSigned to move with you and built to last in all conditions. Recycled ocean-nylon wind shell + UPF 50+ rashguard.',
    availability: 'S / M / L / XL',
    image: IMAGES.seawearApparel,
    imageAlt: 'SeaCatz SeaWear ochre wind shell and ivory UV rashguard',
    variantLabel: 'Size',
    variantOptions: ['S', 'M', 'L', 'XL'],
  },
];

export const FLUME_RUNS: Record<FlumeVelocityKey, FlumeRunData> = {
  '15': {
    cond: 'Flume Velocity: 15 kts • 20°C Saline',
    sc: '0.0182 Cd (Optimal)',
    scW: '30%',
    g2: '0.0265 Cd (+46%)',
    g2W: '45%',
    g1: '0.0410 Cd (+125%)',
    g1W: '68%',
    al: '0.0620 Cd (+241%)',
    alW: '98%',
  },
  '20': {
    cond: 'Flume Velocity: 20 kts • 20°C Saline',
    sc: '0.0168 Cd (Optimal)',
    scW: '28%',
    g2: '0.0242 Cd (+44%)',
    g2W: '42%',
    g1: '0.0385 Cd (+129%)',
    g1W: '65%',
    al: '0.0590 Cd (+251%)',
    alW: '96%',
  },
  '28': {
    cond: 'Flume Velocity: 28 kts • 20°C Saline',
    sc: '0.0154 Cd (Optimal)',
    scW: '25%',
    g2: '0.0228 Cd (+48%)',
    g2W: '40%',
    g1: '0.0362 Cd (+135%)',
    g1W: '62%',
    al: '0.0565 Cd (+267%)',
    alW: '94%',
  },
  '35': {
    cond: 'Flume Velocity: 35 kts • Gale Simulation',
    sc: '0.0148 Cd (Optimal)',
    scW: '24%',
    g2: '0.0221 Cd (+49%)',
    g2W: '39%',
    g1: '0.0358 Cd (+142%)',
    g1W: '61%',
    al: '0.0554 Cd (+274%)',
    alW: '92%',
  },
};

export interface RaceCircuit {
  id: string;
  region: Exclude<RacingRegionKey, 'all'>;
  kicker: string;
  badge: string;
  title: string;
  description: string;
}

export const RACE_CIRCUITS: RaceCircuit[] = [
  {
    id: 'sailgp',
    region: 'europe',
    kicker: 'GLOBAL • F50 CATAMARANS',
    badge: '50+ KTS',
    title: 'SailGP World Championship',
    description:
      '12-nation stadium racing circuit aboard identical wingsailed F50 hydrofoiling catamarans across Sydney, San Francisco, Saint-Tropez, and Cadiz.',
  },
  {
    id: 'transpac',
    region: 'americas',
    kicker: 'PACIFIC • 2,225 NM',
    badge: 'LA → HONOLULU',
    title: 'Transpac Yacht Race',
    description:
      'Biennial 2,225-nautical-mile downwind sleigh ride from Point Fermin to Diamond Head through Pacific trade-wind swells.',
  },
  {
    id: 'fastnet',
    region: 'europe',
    kicker: 'NORTH ATLANTIC • 695 NM',
    badge: 'COWES → CHERBOURG',
    title: 'Rolex Fastnet Race',
    description:
      '400+ offshore monohulls and Ultim trimarans rounding Fastnet Rock off southern Ireland through tidal Celtic Sea currents.',
  },
  {
    id: 'sydney-hobart',
    region: 'southern',
    kicker: 'TASMAN SEA • 628 NM',
    badge: 'BOXING DAY',
    title: 'Sydney Hobart Yacht Race',
    description:
      'Iconic Bass Strait bluewater test from Sydney Harbour to Constitution Dock, pitting 100-foot maxis against 30-knot southerly fronts.',
  },
  {
    id: 'vendee-globe',
    region: 'europe',
    kicker: 'SOLO CIRCUMNAVIGATION • 24,000 NM',
    badge: 'IMOCA 60',
    title: 'Vendée Globe',
    description:
      'Non-stop, unassisted solo round-the-world race aboard foiling IMOCA 60 monohulls via the Cape of Good Hope, Leeuwin, and Cape Horn.',
  },
  {
    id: 'newport-bermuda',
    region: 'americas',
    kicker: 'ATLANTIC • 635 NM',
    badge: 'GULF STREAM',
    title: 'Newport Bermuda Race',
    description:
      'Classic 635-mile offshore navigation challenge crossing the Gulf Stream warm-core eddies from Rhode Island to St. David’s Head.',
  },
];
