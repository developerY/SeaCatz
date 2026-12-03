import { IMAGES } from '../data/seacatzData';
import { ResilientImage } from './ResilientImage';

export function DesignCreedView() {
  return (
    <>
      {/* Hero: SeaCatz DeSign & Sacred Creed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section-lg border-b border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">
              SEACATZ DESIGN • SEA DRAGONS CREED
            </span>
            <h1 className="font-display text-display-lg text-on-surface text-balance">
              We Are Sea Dragons. DeSigned To Move With You.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              We are not mere visitors to the sea; we are organisms tuned to its rhythmic
              frequencies. Hydrofoils and racing craft grant us hydrodynamic flight across unbroken
              swells, honoring marine habitats and advancing zero-emission ocean locomotion.
            </p>
            <div className="bg-surface-container-low border border-outline-variant rounded p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-mono-sm text-primary uppercase">
                  THE SACRED EMBLEM • BIRD OF PREY ✝ • OMEGA • TWIN MOUNTAINS (FIRE &amp; ICE)
                </span>
                {/* Custom Sacred Emblem Mark */}
                <svg
                  width="36"
                  height="28"
                  viewBox="0 0 36 28"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0 text-primary"
                >
                  <path
                    d="M3 22L11 9L18 19L25 9L33 22"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M18 3V13M14 7H22"
                    stroke="#006972"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <path
                    d="M11 25H14.5C13.5 23 14.5 20.5 18 20.5C21.5 20.5 22.5 23 21.5 25H25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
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
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="rounded overflow-hidden border border-outline-variant bg-surface-container-lowest">
              <ResilientImage
                src={IMAGES.kelpForestSunlight}
                alt="Sunbeams filtering through a clear Pacific giant kelp forest"
                className="w-full h-80 object-cover"
              />
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded p-5 flex items-center justify-between gap-4">
              <div>
                <span className="font-mono text-mono-sm text-secondary uppercase">
                  KELP RESTORATION PLEDGE
                </span>
                <p className="font-headline text-headline-sm text-on-surface mt-1 tabular-nums">
                  45,000 m² Replanted
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-mono text-mono-sm shrink-0">
                1% FOR KELP
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Three Ocean Rhythms */}
      <section className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section border-b border-outline-variant">
        <div className="mb-gutter-xl">
          <span className="font-mono text-mono-sm text-primary uppercase">
            OCEANIC RHYTHM &amp; BIOMIMICRY
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface mt-1">
            Three Principles of Fluid Locomotion
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col gap-4 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-secondary">01 // DAWN PATROL</span>
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                wb_sunny
              </span>
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface">Live Under the Sun</h3>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Harnessing radiant thermal winds and morning offshore glass. We test foils when the
              solar heat engine kickstarts ocean currents, converting solar velocity into
              frictionless lift.
            </p>
            <div className="mt-auto pt-4 border-t border-outline-variant grid grid-cols-2 gap-2 font-mono text-mono-sm text-on-surface-variant">
              <span>06:00–10:30 Local</span>
              <span>18–24 kts Thermal</span>
            </div>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col gap-4 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-secondary">02 // BIOMIMICRY</span>
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                forest
              </span>
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface">
              Play in the Kelp Forest
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Leading edges feature tubercle ridges inspired by humpback flippers to carve cleanly
              through subsurface kelp canopies with zero weed snagging and minimal wake disruption.
            </p>
            <div className="mt-auto pt-4 border-t border-outline-variant grid grid-cols-2 gap-2 font-mono text-mono-sm text-on-surface-variant">
              <span>8m–25m Canopy</span>
              <span>&lt; 0.2% Wake</span>
            </div>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col gap-4 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-secondary">03 // TIDAL RHYTHM</span>
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                bedtime
              </span>
            </div>
            <h3 className="font-headline text-headline-sm text-on-surface">
              Sleep Under Stars &amp; Moon
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Resting on anchorage under celestial navigation after downwind crossings. Lunar
              gravitational surges generate the longest groundswell lines on earth.
            </p>
            <div className="mt-auto pt-4 border-t border-outline-variant grid grid-cols-2 gap-2 font-mono text-mono-sm text-on-surface-variant">
              <span>Lunar Spring Surge</span>
              <span>14–18s Swell</span>
            </div>
          </article>
        </div>
      </section>

      {/* SeaCatz Industrial DeSign & Materials Science */}
      <section className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section border-b border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 rounded overflow-hidden border border-outline-variant bg-surface-container-lowest">
            <ResilientImage
              src={IMAGES.carbonFoilWing}
              alt="Precision Toray T1100 carbon hydrofoil wing and Grade 5 titanium fuselage"
              className="w-full h-72 object-cover"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">
              SEACATZ INDUSTRIAL DESIGN
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Built To Last In All Conditions
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
              Every SeaCatz product—from autoclave-cured Toray T1100 carbon masts to CNC-milled
              Grade 5 titanium fuselages and SeaWear storm shells—is engineered for decades of
              saltwater service without galvanic corrosion, delamination, or planned obsolescence.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              <div className="bg-surface-container-low border border-outline-variant rounded p-4">
                <span className="font-mono text-title-md text-primary tabular-nums">7 Bars</span>
                <p className="font-body text-body-sm text-on-surface-variant">Autoclave cure</p>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded p-4">
                <span className="font-mono text-title-md text-secondary tabular-nums">
                  1.2°/100Nm
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">Torsional rigidity</p>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded p-4">
                <span className="font-mono text-title-md text-on-surface tabular-nums">
                  Grade 5 Ti
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">Zero salt corrosion</p>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded p-4">
                <span className="font-mono text-title-md text-secondary tabular-nums">
                  20x Carbon
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">Kelp sequestration</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ocean Aviators & Conservation Sites */}
      <section className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section">
        <div className="mb-gutter-lg">
          <span className="font-mono text-mono-sm text-primary uppercase">HEAVY WATER NETWORK</span>
          <h2 className="font-headline text-headline-lg text-on-surface mt-1">
            Ocean Aviators &amp; Kelp Rewilding Sites
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col justify-between gap-4 h-full">
            <p className="font-body text-body-md text-on-surface-variant italic text-pretty">
              “The Parawing changes downwind paddling forever. I linked 22 kilometers of Maui swells
              without dropping off foil once.”
            </p>
            <footer className="pt-4 border-t border-outline-variant">
              <p className="font-label text-label-lg text-on-surface">Kai Callahan</p>
              <p className="font-mono text-mono-sm text-secondary">M2O Channel • Maui North Shore</p>
            </footer>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col justify-between gap-4 h-full">
            <p className="font-body text-body-md text-on-surface-variant italic text-pretty">
              “The torsional stiffness of the 92cm HM carbon mast gives razor-sharp control during
              30-knot bottom turns with pure acoustic quiet.”
            </p>
            <footer className="pt-4 border-t border-outline-variant">
              <p className="font-label text-label-lg text-on-surface">Dr. Maya Lindqvist</p>
              <p className="font-mono text-mono-sm text-secondary">
                Aerodynamics Pilot • Monterey Bay
              </p>
            </footer>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded p-6 flex flex-col justify-between gap-4 h-full">
            <p className="font-body text-body-md text-on-surface-variant italic text-pretty">
              “In 38-knot kite racing, standard foils cavitate. Our titanium nose cone keeps flow
              attached even when clipping chop at terminal velocity.”
            </p>
            <footer className="pt-4 border-t border-outline-variant">
              <p className="font-label text-label-lg text-on-surface">Tariq Vance</p>
              <p className="font-mono text-mono-sm text-secondary">
                Speed Foil Cup • Cape Town Big Bay
              </p>
            </footer>
          </article>
        </div>
      </section>
    </>
  );
}
