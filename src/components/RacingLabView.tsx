import { useState } from 'react';
import { Check } from 'lucide-react';
import { FLUME_RUNS, IMAGES, RACE_CIRCUITS } from '../data/seacatzData';
import { FlumeVelocityKey, RacingRegionKey } from '../types';
import { ResilientImage } from './ResilientImage';

const CHECKLIST_ITEMS = [
  {
    id: 'vmg-outhaul',
    title: 'Upwind VMG & Outhaul Tension',
    detail: 'Flatten mainsail foot above 14 kts; ease vang slightly in chop to keep leech breathing.',
    spec: '38–42° AWA',
  },
  {
    id: 'foil-rake',
    title: 'Foil Ride-Height & Rake Trim',
    detail:
      'Set +1.5° bow-up rake at takeoff; neutralize to 0° once locked into steady downwind flight.',
    spec: '0.0°–1.5°',
  },
  {
    id: 'mark-rounding',
    title: 'Mark Rounding & Layline Calls',
    detail:
      'Enter wide, exit tight at the windward mark; carry speed through the bear-away into gennaker hoist.',
    spec: 'VMG PRIORITY',
  },
];

export function RacingLabView() {
  const [velocity, setVelocity] = useState<FlumeVelocityKey>('20');
  const [region, setRegion] = useState<RacingRegionKey>('all');
  const [downloaded, setDownloaded] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const activeRun = FLUME_RUNS[velocity];
  const visibleCircuits =
    region === 'all' ? RACE_CIRCUITS : RACE_CIRCUITS.filter((c) => c.region === region);

  const handleDownloadDataset = () => {
    const csvRows = [
      'Velocity_kts,Condition,SeaCatz_T1100_Cd,Gen2_HM_Carbon_Cd,FirstGen_Carbon_Cd,Extruded_Alloy_Cd',
      '15,20C_Saline,0.0182,0.0265,0.0410,0.0620',
      '20,20C_Saline,0.0168,0.0242,0.0385,0.0590',
      '28,20C_Saline,0.0154,0.0228,0.0362,0.0565',
      '35,Gale_Simulation,0.0148,0.0221,0.0358,0.0554',
    ].join('\n');
    const blob = new Blob([csvRows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'seacatz-45m-flume-dataset.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2500);
  };

  const toggleCheck = (id: string) => {
    setCheckedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* Racing & Hydrodynamics Lab Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section border-b border-outline-variant">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-mono-sm text-secondary uppercase">
              SEACATZ RACING • 45M TOWING FLUME BENCHMARKS
            </span>
            <h1 className="font-display text-display-md text-on-surface text-balance">
              Hydrodynamics Lab &amp; Regatta Telemetry
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Computational Fluid Dynamics and calibrated 45-meter towing tank data proving 68%
              lower drag than extruded alloy across 15 to 35 knots.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadDataset}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-on-secondary font-label text-label-lg hover:bg-tertiary transition-colors duration-150 shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {downloaded ? 'check' : 'download'}
            </span>
            <span>{downloaded ? 'Dataset Downloaded (CSV)' : 'Download Towing Dataset'}</span>
          </button>
        </div>
      </section>

      {/* Interactive Flume Velocity Drag Chart + Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section border-b border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Interactive Velocity Bars */}
          <div className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Relative Foil Drag (Cd)
                </h2>
                <p className="font-mono text-mono-sm text-on-surface-variant">{activeRun.cond}</p>
              </div>
              <div
                role="tablist"
                aria-label="Flume velocity"
                className="inline-flex items-center gap-1.5 p-1 rounded-full bg-surface-container-low border border-outline-variant"
              >
                {(['15', '20', '28', '35'] as FlumeVelocityKey[]).map((kt) => {
                  const isActive = kt === velocity;
                  return (
                    <button
                      key={kt}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setVelocity(kt)}
                      className={`px-3 py-1 rounded-full font-mono text-mono-sm transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-primary text-on-primary'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {kt}kt
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between font-mono text-mono-sm">
                  <span className="text-on-surface">SeaCatz T1100 Ultra-Slick</span>
                  <span className="text-secondary tabular-nums">{activeRun.sc}</span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container-low overflow-hidden">
                  <div
                    className="h-full bg-secondary rounded-full transition-all duration-300"
                    style={{ width: activeRun.scW }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between font-mono text-mono-sm">
                  <span className="text-on-surface-variant">Gen-2 High-Modulus Carbon</span>
                  <span className="text-on-surface-variant tabular-nums">{activeRun.g2}</span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container-low overflow-hidden">
                  <div
                    className="h-full bg-primary-container rounded-full transition-all duration-300"
                    style={{ width: activeRun.g2W }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between font-mono text-mono-sm">
                  <span className="text-on-surface-variant">First-Gen Carbon Foils</span>
                  <span className="text-on-surface-variant tabular-nums">{activeRun.g1}</span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container-low overflow-hidden">
                  <div
                    className="h-full bg-outline rounded-full transition-all duration-300"
                    style={{ width: activeRun.g1W }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between font-mono text-mono-sm">
                  <span className="text-on-surface-variant">Extruded Aluminum Foils</span>
                  <span className="text-on-surface-variant tabular-nums">{activeRun.al}</span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container-low overflow-hidden">
                  <div
                    className="h-full bg-outline-variant rounded-full transition-all duration-300"
                    style={{ width: activeRun.alW }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Hydrodynamic Comparison Matrix Table */}
          <div className="lg:col-span-6">
            <div className="w-full bg-surface-container-lowest border border-outline-variant rounded overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container-low border-b border-outline-variant">
                  <tr>
                    <th
                      scope="col"
                      className="px-5 py-3.5 font-label text-label-md text-on-surface-variant uppercase"
                    >
                      Benchmark Metric
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3.5 font-label text-label-md text-primary uppercase"
                    >
                      SeaCatz T1100
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3.5 font-label text-label-md text-on-surface-variant uppercase"
                    >
                      Standard Alloy
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  <tr>
                    <td className="px-5 py-3.5 font-body text-body-md text-on-surface">
                      Stall Speed (Lift Cutoff)
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-secondary tabular-nums">
                      6.2 kts
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-on-surface-variant tabular-nums">
                      11.8 kts
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-body text-body-md text-on-surface">
                      Torsional Mast Rigidity
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-secondary tabular-nums">
                      1.2° / 100Nm
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-on-surface-variant tabular-nums">
                      4.8° / 100Nm
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-body text-body-md text-on-surface">
                      Glide Persistence (Pump)
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-secondary tabular-nums">
                      48 sec loop
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-on-surface-variant tabular-nums">
                      14 sec avg
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-body text-body-md text-on-surface">
                      Anti-Ventilation Finish
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-secondary">
                      Hydro-Silica Matte
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-on-surface-variant">
                      Raw Gelcoat
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-body text-body-md text-on-surface">
                      Fuselage Dry Weight
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-secondary tabular-nums">
                      290g Titanium
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-on-surface-variant tabular-nums">
                      780g Aluminum
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Testing Methodology & Whitepaper */}
      <section id="whitepaper" className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section border-b border-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="bg-surface-container-low border border-outline-variant rounded p-6 flex flex-col gap-2 h-full">
            <span className="font-mono text-mono-sm text-secondary">01 // TOWING FLUME</span>
            <h3 className="font-headline text-headline-sm text-on-surface">
              45m Hydrodynamic Channel
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Computer-synchronized towing gantry running steady sweeps from 0.5 to 22.0 m/s with
              micro-strain telemetry.
            </p>
          </article>
          <article className="bg-surface-container-low border border-outline-variant rounded p-6 flex flex-col gap-2 h-full">
            <span className="font-mono text-mono-sm text-secondary">
              02 // PARTICLE VELOCIMETRY
            </span>
            <h3 className="font-headline text-headline-sm text-on-surface">
              Stereoscopic PIV Imaging
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Laser sheet illumination maps vortex shed trajectories along foil tips to eliminate
              induced tip drag.
            </p>
          </article>
          <article className="bg-surface-container-low border border-outline-variant rounded p-6 flex flex-col gap-2 h-full">
            <span className="font-mono text-mono-sm text-secondary">03 // FIELD VALIDATION</span>
            <h3 className="font-headline text-headline-sm text-on-surface">Open Pacific Gale Runs</h3>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Real-world channel trials in the Molokai Kaiwi Channel and Columbia River Gorge under
              35-knot sustained chop.
            </p>
          </article>
        </div>
      </section>

      {/* Racing Sailboats & Regatta Division */}
      <section id="sailboats" className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section border-b border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center mb-gutter-xl">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-mono-sm text-primary uppercase">
              SEACATZ RACING SAILBOATS • REGATTA DIVISION
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              Racing Sailboats, Foiling Cats &amp; Regatta Craft
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
              SeaCatz Racing brings our 45m towing flume aerodynamics directly to competitive
              sailboats—from foiling A-Class and F18 catamarans to one-design skiffs and offshore
              keelboats. Every rudder, daggerboard, and carbon spar is tuned for maximum VMG, crisp
              helm feel, and zero cavitation.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-outline-variant">
              <div>
                <span className="font-mono text-title-lg text-primary tabular-nums">32.4 kts</span>
                <p className="font-body text-body-sm text-on-surface-variant">Catamaran VMG peak</p>
              </div>
              <div>
                <span className="font-mono text-title-lg text-secondary tabular-nums">38° AWA</span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Upwind pointing angle
                </p>
              </div>
              <div>
                <span className="font-mono text-title-lg text-on-surface tabular-nums">4 Classes</span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  One-design &amp; open
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 rounded overflow-hidden border border-outline-variant bg-surface-container-lowest">
            <ResilientImage
              src={IMAGES.racingSailboatFoiling}
              alt="High-performance SeaCatz racing catamaran sailboat skimming across turquoise ocean swells"
              className="w-full h-72 object-cover"
            />
          </div>
        </div>

        {/* Sailboat Classes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch mb-gutter-xl">
          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col gap-3 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-secondary">
                MULTIHULL • F18 / A-CLASS
              </span>
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                sailing
              </span>
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface">Foiling Catamarans</h3>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Autoclave T1100 carbon L-foils, T-rudder elevators, and low-drag crossbeams engineered
              for sustained double-trapeze flight in 10–28 knots.
            </p>
            <span className="font-mono text-mono-sm text-on-surface mt-auto pt-3 border-t border-outline-variant">
              Apparent Wind: 26–32 kts VMG
            </span>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col gap-3 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-secondary">
                SKIFF &amp; DINGHY • 49ER / MOTH
              </span>
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                directions_boat
              </span>
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface">One-Design Dinghies</h3>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Class-legal high-aspect daggerboards, zero-play titanium rudder gudgeons, and
              responsive carbon tillers built for tight buoy-racing tacks.
            </p>
            <span className="font-mono text-mono-sm text-on-surface mt-auto pt-3 border-t border-outline-variant">
              Stall Margin: +22% Tack Recovery
            </span>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col gap-3 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-secondary">KEELBOAT • J/70 / IRC</span>
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                explore
              </span>
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface">
              Offshore &amp; Inshore Keelboats
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              CFD-faired bulb keels, balanced spade rudders for neutral weather helm, and SeaWear
              foul-weather racing shells for multi-day coastal passages.
            </p>
            <span className="font-mono text-mono-sm text-on-surface mt-auto pt-3 border-t border-outline-variant">
              Rating: IRC &amp; ORC Optimized
            </span>
          </article>
        </div>

        {/* Regatta Tactics, Sail Trim & 2025 Race Calendar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-6 bg-surface-container-low border border-outline-variant rounded p-6 flex flex-col gap-4">
            <span className="font-mono text-mono-sm text-secondary uppercase">
              SAIL TRIM &amp; REGATTA TACTICS
            </span>
            <h3 className="font-headline text-headline-sm text-on-surface">
              Race Course Setup Checklist
            </h3>
            <ul className="flex flex-col gap-3 divide-y divide-outline-variant">
              {CHECKLIST_ITEMS.map((item) => {
                const isDone = Boolean(checkedSteps[item.id]);
                return (
                  <li key={item.id} className="pt-3 first:pt-1">
                    <button
                      type="button"
                      onClick={() => toggleCheck(item.id)}
                      className="w-full text-left flex items-start justify-between gap-4 cursor-pointer group"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                            isDone
                              ? 'bg-secondary border-secondary text-on-secondary'
                              : 'bg-surface-container-lowest border-outline-variant text-transparent group-hover:border-primary'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <div>
                          <p
                            className={`font-label text-label-md ${
                              isDone ? 'text-secondary line-through' : 'text-on-surface'
                            }`}
                          >
                            {item.title}
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-mono-sm text-secondary shrink-0">
                        {item.spec}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col gap-4">
            <span className="font-mono text-mono-sm text-primary uppercase">
              2025 REGATTA CALENDAR
            </span>
            <h3 className="font-headline text-headline-sm text-on-surface">
              SeaCatz Works Racing Schedule
            </h3>
            <div className="divide-y divide-outline-variant flex flex-col">
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="font-label text-label-md text-on-surface">
                    Gorge Catamaran &amp; Foil Regatta
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Hood River, OR • F18 &amp; Wing Foil Open
                  </p>
                </div>
                <span className="font-mono text-mono-sm text-primary tabular-nums shrink-0">
                  JUL 18–20
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="font-label text-label-md text-on-surface">
                    Molokai Channel Crossing
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Maui to Oahu • Parawing &amp; Downwind
                  </p>
                </div>
                <span className="font-mono text-mono-sm text-primary tabular-nums shrink-0">
                  AUG 09–11
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="font-label text-label-md text-on-surface">
                    St. Francis Big Boat Series
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    San Francisco Bay • J/70 &amp; IRC Keelboats
                  </p>
                </div>
                <span className="font-mono text-mono-sm text-primary tabular-nums shrink-0">
                  SEP 12–15
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="font-label text-label-md text-on-surface">
                    Cape Town Bay Speed Sprint
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Bloubergstrand • A-Class &amp; Kite Foil GT
                  </p>
                </div>
                <span className="font-mono text-mono-sm text-primary tabular-nums shrink-0">
                  NOV 04–07
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Worldwide Sailboat Racing Circuits & Offshore Classics */}
        <div className="mt-gutter-xl pt-gutter-xl border-t border-outline-variant flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-mono-sm text-secondary uppercase">
                WORLDWIDE SAILBOAT RACING
              </span>
              <h3 className="font-headline text-headline-md text-on-surface mt-1">
                Global Regatta Circuits &amp; Offshore Classics
              </h3>
            </div>
            <div
              role="tablist"
              aria-label="Worldwide racing regions"
              className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-surface-container-low border border-outline-variant"
            >
              {(
                [
                  { key: 'all', label: 'All Circuits' },
                  { key: 'americas', label: 'Americas & Pacific' },
                  { key: 'europe', label: 'Europe & Med' },
                  { key: 'southern', label: 'Southern Ocean' },
                ] as { key: RacingRegionKey; label: string }[]
              ).map((tab) => {
                const isActive = tab.key === region;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setRegion(tab.key)}
                    className={`px-4 py-1.5 rounded-full font-label text-label-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {visibleCircuits.map((circuit) => (
              <article
                key={circuit.id}
                className="bg-surface-container-lowest border border-outline-variant rounded p-5 flex flex-col gap-2 h-full"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-secondary">{circuit.kicker}</span>
                  <span className="font-mono text-mono-sm text-primary tabular-nums shrink-0">
                    {circuit.badge}
                  </span>
                </div>
                <h4 className="font-headline text-title-lg text-on-surface">{circuit.title}</h4>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {circuit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Global Demo & Test Centers */}
      <section id="centers" className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-gutter-lg">
          <div>
            <span className="font-mono text-mono-sm text-primary uppercase">GLOBAL OUTPOSTS</span>
            <h2 className="font-headline text-headline-lg text-on-surface mt-1">
              Worldwide Demo &amp; Racing Centers
            </h2>
          </div>
          <span className="font-mono text-mono-sm text-on-surface-variant">
            MOLOKAI 2 OAHU • GORGE DOWNWIND • DEFI DU VENT
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col gap-3 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-secondary">HAWAII PACIFIC</span>
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                location_on
              </span>
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface">Maui North Shore</h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              2.5m – 4.5m Maliko Gulch swells • Parawing Gen-4 &amp; Apex 850/1050 demo fleet.
            </p>
            <span className="font-mono text-mono-sm text-on-surface mt-auto pt-3 border-t border-outline-variant">
              Lead: Kai Callahan
            </span>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col gap-3 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-secondary">OREGON / COLUMBIA</span>
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                location_on
              </span>
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface">The Gorge Hatchery</h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              28–35 kt Viento river rollers • Complete 2025 SeaCatz Fleet &amp; SeaWear outpost.
            </p>
            <span className="font-mono text-mono-sm text-on-surface mt-auto pt-3 border-t border-outline-variant">
              Lead: Erik Sörensen
            </span>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col gap-3 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-secondary">CAPE TOWN, ZA</span>
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                location_on
              </span>
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface">
              Bloubergstrand Big Bay
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              Cape Doctor 35 kt ocean wind • Kite Foil GT Race &amp; T1100 mast tuning.
            </p>
            <span className="font-mono text-mono-sm text-on-surface mt-auto pt-3 border-t border-outline-variant">
              Lead: Tariq Vance
            </span>
          </article>
        </div>
      </section>
    </>
  );
}
