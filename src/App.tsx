/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BuildBagDrawer } from './components/BuildBagDrawer';
import { DesignCreedView } from './components/DesignCreedView';
import { FleetStoreView } from './components/FleetStoreView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { RacingLabView } from './components/RacingLabView';
import { BagItem, CatalogCategory, DisciplineKey, PageRoute } from './types';

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [pendingHash, setPendingHash] = useState<string | undefined>(undefined);
  const [fleetCategory, setFleetCategory] = useState<CatalogCategory>('all');
  const [quiverDiscipline, setQuiverDiscipline] = useState<DisciplineKey>('parawing');
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);

  useEffect(() => {
    const titles: Record<PageRoute, string> = {
      home: 'SeaCatz — Hydrofoils, Racing, DeSign & SeaWear',
      fleet: 'SeaCatz — Fleet & SeaWear Store',
      lab: 'SeaCatz — Racing & Hydrodynamics Lab',
      creed: 'SeaCatz — DeSign & Sea Dragons Creed',
    };
    document.title = titles[route];
  }, [route]);

  useEffect(() => {
    if (pendingHash) {
      const timer = window.setTimeout(() => {
        const target = document.getElementById(pendingHash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
        setPendingHash(undefined);
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route, pendingHash]);

  const handleNavigate = (
    nextRoute: PageRoute,
    hash?: string,
    options?: { category?: CatalogCategory; discipline?: DisciplineKey }
  ) => {
    if (options?.category) {
      setFleetCategory(options.category);
    } else if (nextRoute === 'fleet' && !options?.category) {
      setFleetCategory('all');
    }
    if (options?.discipline) {
      setQuiverDiscipline(options.discipline);
    }
    setRoute(nextRoute);
    setPendingHash(hash);
  };

  const handleAddToBag = (payload: {
    id: string;
    title: string;
    unitPrice: number;
    kicker: string;
    variant?: string;
  }) => {
    const key = `${payload.id}::${payload.variant || 'default'}`;
    setBagItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          id: payload.id,
          title: payload.title,
          unitPrice: payload.unitPrice,
          kicker: payload.kicker,
          variant: payload.variant,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <Header
        activeRoute={route}
        onNavigate={handleNavigate}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        {route === 'home' && <HomeView onNavigate={handleNavigate} />}
        {route === 'fleet' && (
          <FleetStoreView
            initialCategory={fleetCategory}
            initialDiscipline={quiverDiscipline}
            bagCount={bagCount}
            onOpenBag={() => setBagOpen(true)}
            onAddToBag={handleAddToBag}
          />
        )}
        {route === 'lab' && <RacingLabView />}
        {route === 'creed' && <DesignCreedView />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <BuildBagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
