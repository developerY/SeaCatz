import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_ITEMS: { label: string; route: PageRoute; hash?: string }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Fleet & SeaWear', route: 'fleet' },
  { label: 'Racing & Lab', route: 'lab' },
  { label: 'DeSign & Creed', route: 'creed' },
  { label: 'Contact', route: 'home', hash: 'contact' },
];

export function Header({ activeRoute, onNavigate, bagCount, onOpenBag }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-gutter-lg">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-3 shrink-0 text-left cursor-pointer"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-primary text-on-primary">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              waves
            </span>
          </span>
          <span className="flex flex-col">
            <span className="font-headline text-title-lg text-on-surface leading-none">
              SeaCatz
            </span>
            <span className="font-mono text-mono-sm text-on-surface-variant">MARINE LABS</span>
          </span>
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-gutter-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.hash === undefined && item.route === activeRoute;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.route, item.hash)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('fleet', 'quiver')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-lg hover:bg-surface-container-low transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Quiver Tool
          </button>
          <button
            type="button"
            onClick={() => (bagCount > 0 ? onOpenBag() : handleLinkClick('fleet'))}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{bagCount > 0 ? `Order Gear (${bagCount})` : 'Order Gear'}</span>
          </button>
        </div>

        <div className="flex lg:hidden items-center gap-2 shrink-0">
          {bagCount > 0 && (
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open build bag with ${bagCount} items`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-primary text-on-primary font-mono text-mono-sm cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                shopping_bag
              </span>
              <span className="tabular-nums">{bagCount}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low border border-outline-variant text-on-surface cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-outline-variant bg-surface px-4 py-4 flex flex-col gap-3">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.hash === undefined && item.route === activeRoute;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.route, item.hash)}
                  className={`text-left px-3 py-2.5 rounded font-label text-label-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-outline-variant">
            <button
              type="button"
              onClick={() => handleLinkClick('fleet', 'quiver')}
              className="px-4 py-2.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-md cursor-pointer"
            >
              Quiver Tool
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                if (bagCount > 0) {
                  onOpenBag();
                } else {
                  handleLinkClick('fleet');
                }
              }}
              className="px-4 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer"
            >
              {bagCount > 0 ? `Order Gear (${bagCount})` : 'Order Gear'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
