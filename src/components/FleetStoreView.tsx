import { useEffect, useState } from 'react';
import { CATALOG_ITEMS } from '../data/seacatzData';
import { CatalogCategory, CatalogItem, DisciplineKey } from '../types';
import { ResilientImage } from './ResilientImage';

interface FleetStoreViewProps {
  initialCategory?: CatalogCategory;
  initialDiscipline?: DisciplineKey;
  bagCount: number;
  onOpenBag: () => void;
  onAddToBag: (payload: {
    id: string;
    title: string;
    unitPrice: number;
    kicker: string;
    variant?: string;
  }) => void;
}

const FILTER_TABS: { key: CatalogCategory; label: string }[] = [
  { key: 'all', label: 'All Gear (6)' },
  { key: 'foil', label: 'Hydrofoil Fleet' },
  { key: 'hardware', label: 'Masts & Titanium' },
  { key: 'seawear', label: 'SeaWear & Merch' },
];

export function FleetStoreView({
  initialCategory = 'all',
  initialDiscipline = 'parawing',
  bagCount,
  onOpenBag,
  onAddToBag,
}: FleetStoreViewProps) {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>(initialCategory);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const defaults: Record<string, string> = {};
    for (const item of CATALOG_ITEMS) {
      if (item.variantOptions && item.variantOptions.length > 0) {
        defaults[item.id] = item.variantOptions[0];
      }
    }
    return defaults;
  });
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  // Quiver Calculator state
  const [discipline, setDiscipline] = useState<DisciplineKey>(initialDiscipline);
  const [weightKg, setWeightKg] = useState(78);
  const [windKts, setWindKts] = useState(18);

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    if (initialDiscipline) {
      setDiscipline(initialDiscipline);
    }
  }, [initialDiscipline]);

  const filteredItems =
    activeCategory === 'all'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === activeCategory);

  const handleAddItem = (item: CatalogItem) => {
    const chosenVariant = selectedVariants[item.id];
    onAddToBag({
      id: item.id,
      title: item.title,
      unitPrice: item.price,
      kicker: item.kicker,
      variant: chosenVariant,
    });
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
    }, 1500);
  };

  // Quiver formulas matching Stitch design
  const baseArea = discipline === 'parawing' ? 980 : discipline === 'wing' ? 860 : 640;
  const computedArea = Math.max(
    580,
    Math.min(1250, Math.round((baseArea + (weightKg - 75) * 6 - (windKts - 18) * 14) / 10) * 10)
  );
  const computedMast =
    discipline === 'kite' ? (windKts > 25 ? 102 : 92) : windKts > 24 ? 85 : 80;
  const quiverPrice = discipline === 'parawing' ? 1299 : discipline === 'wing' ? 2450 : 2890;
  const quiverPriceFormatted = `$${quiverPrice.toLocaleString()} USD`;
  const quiverLabel =
    discipline === 'parawing'
      ? 'Parawing WaveFlight'
      : discipline === 'wing'
        ? 'Wing Foil Apex'
        : 'Kite Foil SpeedGT';
  const quiverGlide =
    discipline === 'kite' ? '15.8 : 1' : discipline === 'parawing' ? '15.2 : 1' : '14.4 : 1';
  const quiverNotes =
    discipline === 'parawing'
      ? 'Ultra-fast depower setup. Effortless paddling onto rolling open-ocean humps with pocket-pack waist stowage.'
      : discipline === 'wing'
        ? 'Balanced dihedral wing-foil geometry for crisp rail-to-rail carving, early lift, and effortless pumping cadence.'
        : 'Low-drag thin-taper profile engineered for high-velocity upwind angles and zero ventilation at 35+ knots.';

  const handleQuiverPreOrder = () => {
    onAddToBag({
      id: `custom-${discipline}-${computedArea}`,
      title: `${quiverLabel} ${computedArea}`,
      unitPrice: quiverPrice,
      kicker: `CUSTOM QUIVER • ${discipline.toUpperCase()}`,
      variant: `${computedArea}cm² Wing • ${computedMast}cm HM Carbon Mast (${weightKg}kg @ ${windKts}kts)`,
    });
    onOpenBag();
  };

  return (
    <>
      {/* Page Header + Category Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-page-margin pt-section pb-gutter-xl border-b border-outline-variant">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-mono-sm text-secondary uppercase">
              2025 HYDROFOIL FLEET • SEACATZ STORE &amp; SEAWEAR
            </span>
            <h1 className="font-display text-display-md text-on-surface text-balance">
              Hardware &amp; SeaWear Built For Open Water
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Autoclave-cured Toray T1100 hydrofoils, Grade 5 titanium fuselages, and SeaWear
              technical apparel designed to move with you in all conditions.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenBag}
            className="flex items-center gap-3 bg-surface-container-low border border-outline-variant rounded px-4 py-3 shrink-0 hover:border-primary transition-colors cursor-pointer self-start md:self-auto"
          >
            <span className="material-symbols-outlined text-primary" aria-hidden="true">
              shopping_bag
            </span>
            <span className="font-label text-label-md text-on-surface">Build Bag:</span>
            <span className="font-mono text-mono-md text-primary tabular-nums">
              {bagCount} {bagCount === 1 ? 'item' : 'items'}
            </span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="mt-gutter-xl">
          <div
            role="tablist"
            aria-label="Catalog categories"
            className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-surface-container-low border border-outline-variant"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = tab.key === activeCategory;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.key)}
                  className={`px-5 py-2 rounded-full font-label text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section border-b border-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {filteredItems.map((item) => {
            const isAdded = recentlyAddedId === item.id;
            return (
              <article
                key={item.id}
                className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col justify-between gap-5 h-full"
              >
                <div className="flex flex-col gap-3">
                  {item.image && (
                    <div className="rounded overflow-hidden border border-outline-variant">
                      <ResilientImage
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        className="w-full h-40 object-cover"
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm text-secondary">{item.kicker}</span>
                    <span className="font-mono text-mono-md text-primary tabular-nums">
                      {item.priceLabel}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-sm text-on-surface">{item.title}</h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {item.description}
                  </p>
                  {item.specs && (
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-outline-variant font-mono text-mono-sm text-on-surface-variant">
                      <span>{item.specs[0]}</span>
                      <span>{item.specs[1]}</span>
                    </div>
                  )}
                  {item.variantOptions && (
                    <div className="pt-2 flex flex-col gap-1.5">
                      <span className="font-label text-label-sm text-on-surface-variant uppercase">
                        {item.variantLabel}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {item.variantOptions.map((opt) => {
                          const selected = selectedVariants[item.id] === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setSelectedVariants((prev) => ({ ...prev, [item.id]: opt }))
                              }
                              className={`px-2.5 py-1 rounded font-mono text-mono-sm transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-secondary-container text-on-secondary-container border border-secondary'
                                  : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <footer className="pt-4 border-t border-outline-variant flex items-center justify-between gap-3">
                  <span className="font-mono text-mono-sm text-secondary">{item.availability}</span>
                  <button
                    type="button"
                    onClick={() => handleAddItem(item)}
                    className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-150 cursor-pointer ${
                      isAdded
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-primary text-on-primary hover:bg-primary-container'
                    }`}
                  >
                    {isAdded ? 'Added' : 'Add to Build'}
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive Quiver Customizer */}
      <section id="quiver" className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div>
              <span className="font-mono text-mono-sm text-secondary uppercase">
                HYDRODYNAMIC TUNING LAB
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface mt-1">
                Quiver Customizer &amp; Wing Calculator
              </h2>
              <p className="font-body text-body-md text-on-surface-variant mt-2">
                Compute your exact front wing surface area (cm²) and mast length (cm) from your
                discipline, dry weight, and local swell velocity.
              </p>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col gap-6">
              <div>
                <span className="font-label text-label-md text-on-surface block mb-3">
                  1. Riding Discipline
                </span>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { key: 'parawing', label: 'Parawing' },
                      { key: 'wing', label: 'Wing Foil' },
                      { key: 'kite', label: 'Kite Foil' },
                    ] as { key: DisciplineKey; label: string }[]
                  ).map((item) => {
                    const isActive = item.key === discipline;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setDiscipline(item.key)}
                        className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-150 cursor-pointer ${
                          isActive
                            ? 'bg-secondary text-on-secondary'
                            : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="weight-range" className="font-label text-label-md text-on-surface">
                    2. Rider Dry Body Weight
                  </label>
                  <span className="font-mono text-mono-md text-primary tabular-nums">
                    {weightKg} kg ({Math.round(weightKg * 2.2046)} lbs)
                  </span>
                </div>
                <input
                  id="weight-range"
                  type="range"
                  min={50}
                  max={115}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="wind-range" className="font-label text-label-md text-on-surface">
                    3. Prevailing Wind &amp; Swell Velocity
                  </label>
                  <span className="font-mono text-mono-md text-secondary tabular-nums">
                    {windKts} kts
                  </span>
                </div>
                <input
                  id="wind-range"
                  type="range"
                  min={8}
                  max={40}
                  value={windKts}
                  onChange={(e) => setWindKts(Number(e.target.value))}
                  className="w-full accent-secondary cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <article className="bg-surface-container-low border border-outline-variant rounded p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-sm text-secondary uppercase">
                  RECOMMENDED SETUP
                </span>
                <span className="font-mono text-mono-sm text-on-surface-variant">T1100 + Ti G5</span>
              </div>
              <div>
                <p className="font-display text-display-md text-primary tabular-nums">
                  {computedArea} cm²
                </p>
                <p className="font-headline text-title-lg text-on-surface mt-1">
                  {quiverLabel} {computedArea} • {computedMast}cm HM Carbon
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-outline-variant">
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    Projected Glide
                  </span>
                  <p className="font-mono text-mono-md text-secondary tabular-nums">
                    {quiverGlide}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    Mast Length
                  </span>
                  <p className="font-mono text-mono-md text-on-surface tabular-nums">
                    {computedMast} cm
                  </p>
                </div>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                {quiverNotes}
              </p>
              <button
                type="button"
                onClick={handleQuiverPreOrder}
                className="w-full py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                Pre-Order This Build ({quiverPriceFormatted})
              </button>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
