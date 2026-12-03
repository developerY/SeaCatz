import { FormEvent, useState } from 'react';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  return (
    <footer className="bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section grid grid-cols-1 md:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary" aria-hidden="true">
              waves
            </span>
            <span className="font-headline text-title-lg text-on-surface">SeaCatz</span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant">
            High-performance hydrofoil engineering, regatta racing, DeSign, and all-condition SeaWear.
          </p>
          <span className="font-mono text-mono-sm text-secondary">
            OCEAN TEST LAB: SWELL ACTIVE (1.8M @ 13S)
          </span>
        </div>

        <div className="flex flex-col gap-2 items-start">
          <h3 className="font-label text-label-md text-on-surface uppercase">Fleet &amp; Store</h3>
          <button
            type="button"
            onClick={() => onNavigate('fleet')}
            className="font-body text-body-sm text-on-surface-variant hover:text-primary cursor-pointer"
          >
            Parawing Gen-4
          </button>
          <button
            type="button"
            onClick={() => onNavigate('fleet')}
            className="font-body text-body-sm text-on-surface-variant hover:text-primary cursor-pointer"
          >
            Wing Foil Pro Complete
          </button>
          <button
            type="button"
            onClick={() => onNavigate('fleet')}
            className="font-body text-body-sm text-on-surface-variant hover:text-primary cursor-pointer"
          >
            Kite Foil GT Race
          </button>
          <button
            type="button"
            onClick={() => onNavigate('fleet')}
            className="font-body text-body-sm text-on-surface-variant hover:text-primary cursor-pointer"
          >
            SeaWear &amp; Merchandise
          </button>
        </div>

        <div className="flex flex-col gap-2 items-start">
          <h3 className="font-label text-label-md text-on-surface uppercase">Racing &amp; R&amp;D</h3>
          <button
            type="button"
            onClick={() => onNavigate('lab')}
            className="font-body text-body-sm text-on-surface-variant hover:text-primary cursor-pointer"
          >
            Hydrodynamics Lab &amp; Flume
          </button>
          <button
            type="button"
            onClick={() => onNavigate('fleet', 'quiver')}
            className="font-body text-body-sm text-on-surface-variant hover:text-primary cursor-pointer"
          >
            Quiver Calculator
          </button>
          <button
            type="button"
            onClick={() => onNavigate('creed')}
            className="font-body text-body-sm text-on-surface-variant hover:text-primary cursor-pointer"
          >
            Sea Dragons Creed
          </button>
          <button
            type="button"
            onClick={() => onNavigate('lab', 'centers')}
            className="font-body text-body-sm text-on-surface-variant hover:text-primary cursor-pointer"
          >
            Global Test Centers
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-label text-label-md text-on-surface uppercase">Swell Dispatch</h3>
          <p className="font-body text-body-sm text-on-surface-variant">
            Live swell telemetry, gear drops, and flume memos.
          </p>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="pilot@seacatz.com"
              aria-label="Email for Swell Dispatch"
              className="w-full px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant font-body text-body-sm text-on-surface"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-full bg-secondary text-on-secondary font-label text-label-md hover:bg-tertiary shrink-0 cursor-pointer transition-colors duration-150"
            >
              Join
            </button>
          </form>
          {subscribedEmail && (
            <span className="font-mono text-mono-sm text-secondary" role="status">
              Subscribed {subscribedEmail} to Swell Dispatch.
            </span>
          )}
        </div>
      </div>

      <div className="border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin py-4 flex flex-wrap items-center justify-between gap-4">
          <span className="font-body text-body-sm text-on-surface-variant">
            © 2025 SeaCatz Marine Labs. All rights reserved.
          </span>
          <span className="font-mono text-mono-sm text-on-surface-variant">
            hello@seacatz.com • 1% For Kelp Restoration
          </span>
        </div>
      </div>
    </footer>
  );
}
