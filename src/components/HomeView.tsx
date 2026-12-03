import { FormEvent, useState } from 'react';
import { IMAGES, PROTOTYPE_SPECS } from '../data/seacatzData';
import { CatalogCategory, DisciplineKey, PageRoute, PrototypeKey } from '../types';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  onNavigate: (
    route: PageRoute,
    hash?: string,
    options?: { category?: CatalogCategory; discipline?: DisciplineKey }
  ) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const [selectedProto, setSelectedProto] = useState<PrototypeKey>('hawk');
  const [contactOpen, setContactOpen] = useState(false);
  const [shaperSent, setShaperSent] = useState(false);
  const [shaperEmail, setShaperEmail] = useState('');
  const [shaperNotes, setShaperNotes] = useState('');

  const activeSpec = PROTOTYPE_SPECS[selectedProto];

  const handleShaperSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!shaperEmail.trim() || !shaperNotes.trim()) return;
    setShaperSent(true);
    setShaperEmail('');
    setShaperNotes('');
  };

  return (
    <>
      {/* Hero: Editorial Manifesto First + Twin Feature & Live Telemetry */}
      <section className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section-lg border-b border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container">
              <span
                role="status"
                aria-label="Live buoy active"
                className="inline-block w-2 h-2 rounded-full bg-secondary shrink-0"
              />
              <span className="font-mono text-mono-sm">
                SEACATZ × HYDROFOIL LAB • PACIFIC SWELL 1.8M @ 13S
              </span>
            </div>

            <h1 className="font-display text-display-lg text-on-surface text-balance">
              Unleash Monstrous Glide Across Every Swell.
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              SeaCatz unites racing sailboats, regatta tactics, industrial DeSign, and all-condition
              SeaWear with Toray T1100 hydrofoil engineering. Built for effortless lift, upwind VMG,
              and life in the ocean.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onNavigate('fleet')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                <span>Explore Gear Fleet</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('lab')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-lg hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
              >
                <span>Hydrodynamic Benchmarks</span>
              </button>
            </div>

            {/* Key Benchmarks Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-4 border-t border-outline-variant">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-headline-sm text-primary tabular-nums">6.8 kts</span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Early takeoff threshold
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-headline-sm text-secondary tabular-nums">
                  14.8 : 1
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Downwind glide ratio
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-headline-sm text-on-surface tabular-nums">
                  0.0168 Cd
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Flume drag coefficient
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-headline-sm text-on-surface tabular-nums">
                  38.4 kts
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  GPS audited speed record
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Swell Photography + Live Prototype Telemetry Switcher */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="rounded overflow-hidden border border-outline-variant bg-surface-container-lowest">
              <ResilientImage
                src={IMAGES.heroHydrofoilSwell}
                alt="SeaCatz hydrofoil rider carving across sunlit Pacific swells"
                className="w-full h-64 object-cover"
              />
            </div>

            <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col gap-4">
              <header className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-headline text-title-lg text-on-surface">
                    Flight Aero-Telemetry
                  </h2>
                  <p className="font-mono text-mono-sm text-on-surface-variant">
                    ACTIVE BUOY SENSOR MATRIX
                  </p>
                </div>
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-mono text-mono-sm shrink-0"
                >
                  <span className="w-2 h-2 rounded-full bg-secondary" aria-hidden="true" />
                  <span>{activeSpec.status}</span>
                </span>
              </header>

              <div role="tablist" aria-label="Prototype wing telemetry" className="flex flex-wrap gap-2">
                {(Object.keys(PROTOTYPE_SPECS) as PrototypeKey[]).map((key) => {
                  const spec = PROTOTYPE_SPECS[key];
                  const isActive = key === selectedProto;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedProto(key)}
                      className={`px-3 py-1.5 rounded-full font-label text-label-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface'
                      }`}
                    >
                      {spec.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-outline-variant">
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    Aspect Ratio
                  </span>
                  <p className="font-mono text-mono-md text-on-surface tabular-nums">
                    {activeSpec.ar}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    Takeoff Threshold
                  </span>
                  <p className="font-mono text-mono-md text-on-surface tabular-nums">
                    {activeSpec.takeoff}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    Glide Ratio (L/D)
                  </span>
                  <p className="font-mono text-mono-md text-secondary tabular-nums">
                    {activeSpec.glide}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    Carbon Layup
                  </span>
                  <p className="font-mono text-mono-md text-on-surface">{activeSpec.layup}</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Twin Feature: SeaCatz DeSign & SeaWear + Three Disciplines */}
      <section className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section border-b border-outline-variant">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-gutter-xl">
          <div>
            <span className="font-mono text-mono-sm text-primary uppercase">
              2025 FLEET &amp; SEACATZ MERCHANDISE
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface mt-1">
              Three Disciplines, Built To Last
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('fleet')}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:underline cursor-pointer self-start md:self-auto"
          >
            <span>Open Full Fleet &amp; SeaWear Store</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col justify-between gap-6 h-full">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-secondary">TIER 01 • DOWNWIND</span>
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  kitesurfing
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface">Parawing Gen-4</h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Boomless, waist-packable 1.4L downwind propulsion with Teijin 28g ripstop canopy and
                instant one-handed depower.
              </p>
            </div>
            <footer className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
              <span className="font-mono text-mono-md text-on-surface tabular-nums">$1,299 USD</span>
              <button
                type="button"
                onClick={() => onNavigate('fleet', 'quiver', { discipline: 'parawing' })}
                className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                Configure
              </button>
            </footer>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col justify-between gap-6 h-full">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-secondary">TIER 02 • ALL-WATER</span>
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  surfing
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Wing Foil Pro Complete
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                High-aspect dihedral wings paired with ultra-stiff Toray M40J monocoque carbon masts
                for explosive wave carving.
              </p>
            </div>
            <footer className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
              <span className="font-mono text-mono-md text-on-surface tabular-nums">
                $2,450 Full Foil
              </span>
              <button
                type="button"
                onClick={() => onNavigate('fleet', 'quiver', { discipline: 'wing' })}
                className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                Configure
              </button>
            </footer>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col justify-between gap-6 h-full">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-secondary">TIER 03 • RACING</span>
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  speed
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface">Kite Foil GT Race</h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Grade 5 titanium micro-sleeve fuselage (0.014 Cd) and 102cm thin-taper mast reaching
                38.4 kts with zero cavitation.
              </p>
            </div>
            <footer className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
              <span className="font-mono text-mono-md text-on-surface tabular-nums">$2,890 USD</span>
              <button
                type="button"
                onClick={() => onNavigate('fleet', 'quiver', { discipline: 'kite' })}
                className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                Configure
              </button>
            </footer>
          </article>
        </div>

        {/* SeaCatz DeSign & SeaWear Banner */}
        <div className="mt-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-lg bg-surface-container-low border border-outline-variant rounded p-6 items-center">
          <div className="md:col-span-5 rounded overflow-hidden border border-outline-variant">
            <ResilientImage
              src={IMAGES.seawearApparel}
              alt="SeaCatz SeaWear technical coastal apparel in burnt ochre and sand ivory"
              className="w-full h-56 object-cover"
            />
          </div>
          <div className="md:col-span-7 flex flex-col gap-3">
            <span className="font-mono text-mono-sm text-primary uppercase">
              SEACATZ DESIGN &amp; MERCHANDISE
            </span>
            <h3 className="font-headline text-headline-md text-on-surface">
              SeaWear — DeSigned To Move With You
            </h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
              Built to last in all conditions. Salt-resistant UV surf shells, breathable merino-lined
              rashguards, and harness-ready boardshorts engineered alongside our hydrofoil hardware.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('fleet', undefined, { category: 'seawear' })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-lg hover:border-primary transition-colors duration-150 cursor-pointer"
              >
                Browse SeaWear Collection
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sea Dragons Creed & Conservation */}
      <section id="creed" className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section border-b border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">
              HERITAGE, DESIGN &amp; ETHOS
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              We Are Sea Dragons
            </h2>
            <blockquote className="border-l-2 border-primary pl-5 flex flex-col gap-2">
              <p className="font-headline text-title-lg text-on-surface">
                “We live in the ocean, under the sun.”
              </p>
              <p className="font-headline text-title-lg text-on-surface">
                “We play in the ocean, under the kelp forest.”
              </p>
              <p className="font-headline text-title-lg text-on-surface">
                “We sleep in the ocean, under the stars and the moon.”
              </p>
            </blockquote>
            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
              Our leading edges borrow tubercle geometry from humpback flippers to glide cleanly
              through kelp canopies without snagging. Every SeaCatz foil and SeaWear garment funds
              1% for Giant Kelp Forest Rewilding across Monterey Bay, Oregon, and Tasmania—45,000 m²
              replanted to date.
            </p>
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
              <div className="bg-surface-container-low border border-outline-variant rounded p-4">
                <span className="material-symbols-outlined text-primary mb-1" aria-hidden="true">
                  wb_sunny
                </span>
                <p className="font-label text-label-md text-on-surface">Dawn Thermal</p>
                <p className="font-mono text-mono-sm text-on-surface-variant">18–24 kts</p>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded p-4">
                <span className="material-symbols-outlined text-secondary mb-1" aria-hidden="true">
                  forest
                </span>
                <p className="font-label text-label-md text-on-surface">Kelp Canopy</p>
                <p className="font-mono text-mono-sm text-on-surface-variant">&lt; 0.2% wake</p>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded p-4">
                <span className="material-symbols-outlined text-tertiary mb-1" aria-hidden="true">
                  bedtime
                </span>
                <p className="font-label text-label-md text-on-surface">Lunar Surge</p>
                <p className="font-mono text-mono-sm text-on-surface-variant">14–18s swell</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="rounded overflow-hidden border border-outline-variant">
              <ResilientImage
                src={IMAGES.kelpForestSunlight}
                alt="Sunbeams filtering through a thriving Pacific giant kelp forest"
                className="w-full h-80 object-cover"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="bg-surface-container-lowest border border-outline-variant rounded p-4">
                <p className="font-body text-body-sm text-on-surface-variant italic">
                  “I linked 22 km of Maui swells without dropping off foil once. Stashes into your
                  waist pouch in 3 seconds.”
                </p>
                <p className="font-label text-label-md text-on-surface mt-2">
                  Kai Callahan — M2O Channel
                </p>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded p-4">
                <p className="font-body text-body-sm text-on-surface-variant italic">
                  “Zero mast twist and pure acoustic quiet during 30-knot bottom turns on the 92cm
                  HM carbon mast.”
                </p>
                <p className="font-label text-label-md text-on-surface mt-2">
                  Dr. Maya Lindqvist — Wing Foil Pilot
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Quiver CTA */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section">
        <div className="bg-surface-container-low border border-outline-variant rounded p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="font-mono text-mono-sm text-primary uppercase">
                PRECISION FOIL TUNING &amp; CONTACT
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Ready to Calculate Your Exact SeaCatz Setup?
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Dial in your front wing area and mast stiffness in our Quiver Tool, or reach our
                shapers directly at{' '}
                <button
                  type="button"
                  onClick={() => {
                    setContactOpen((prev) => !prev);
                    setShaperSent(false);
                  }}
                  className="font-mono text-mono-md text-primary underline hover:text-primary-container cursor-pointer"
                >
                  hello@seacatz.com
                </button>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('fleet', 'quiver')}
                className="px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                Launch Quiver Calculator
              </button>
              <button
                type="button"
                onClick={() => onNavigate('lab')}
                className="px-6 py-3 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-lg hover:bg-surface-container transition-colors duration-150 cursor-pointer"
              >
                Inspect Flume Lab
              </button>
            </div>
          </div>

          {contactOpen && (
            <form
              onSubmit={handleShaperSubmit}
              className="pt-5 border-t border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
            >
              <div className="md:col-span-4 flex flex-col gap-1.5">
                <label
                  htmlFor="shaper-email"
                  className="font-label text-label-sm text-on-surface-variant uppercase"
                >
                  Your Email
                </label>
                <input
                  id="shaper-email"
                  type="email"
                  required
                  value={shaperEmail}
                  onChange={(e) => setShaperEmail(e.target.value)}
                  placeholder="pilot@seacatz.com"
                  className="px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant font-body text-body-sm text-on-surface"
                />
              </div>
              <div className="md:col-span-6 flex flex-col gap-1.5">
                <label
                  htmlFor="shaper-notes"
                  className="font-label text-label-sm text-on-surface-variant uppercase"
                >
                  Rider Weight, Spot &amp; Foil Question
                </label>
                <input
                  id="shaper-notes"
                  type="text"
                  required
                  value={shaperNotes}
                  onChange={(e) => setShaperNotes(e.target.value)}
                  placeholder="e.g. 78kg, Gorge downwind, Hawk-X 850 vs Apex 1050"
                  className="px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant font-body text-body-sm text-on-surface"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 rounded-full bg-secondary text-on-secondary font-label text-label-md hover:bg-tertiary cursor-pointer"
                >
                  Send to Lab
                </button>
              </div>
              {shaperSent && (
                <p className="md:col-span-12 font-mono text-mono-sm text-secondary" role="status">
                  Dispatch logged for hello@seacatz.com — our shaper team will respond within 24h.
                </p>
              )}
            </form>
          )}
        </div>
      </section>
    </>
  );
}
