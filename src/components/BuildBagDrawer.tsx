import { FormEvent, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { BagItem, PageRoute } from '../types';

interface BuildBagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function BuildBagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
  onNavigate,
}: BuildBagDrawerProps) {
  const [pilotName, setPilotName] = useState('');
  const [pilotEmail, setPilotEmail] = useState('');
  const [shippingPort, setShippingPort] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    total: number;
    kelpContribution: number;
    itemCount: number;
  } | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const kelpGrant = Math.round(subtotal * 0.01);

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (!pilotName.trim() || !pilotEmail.trim() || !shippingPort.trim() || items.length === 0) {
      return;
    }
    const orderNumber = `SC-${Math.floor(1040 + Math.random() * 8900)}`;
    setConfirmedOrder({
      orderId: orderNumber,
      total: subtotal,
      kelpContribution: kelpGrant,
      itemCount: totalCount,
    });
    onClearBag();
    setPilotName('');
    setPilotEmail('');
    setShippingPort('');
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-on-surface/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="build-bag-title"
    >
      <div className="fixed inset-0" onClick={handleClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md bg-surface-container-lowest border-l border-outline-variant h-full flex flex-col">
        <header className="px-6 py-5 border-b border-outline-variant flex items-center justify-between gap-4 bg-surface">
          <div>
            <span className="font-mono text-mono-sm text-secondary uppercase">
              SEACATZ FLEET BUILDER
            </span>
            <h2 id="build-bag-title" className="font-headline text-title-lg text-on-surface">
              Build Bag ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close build bag"
            className="w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-on-surface flex items-center justify-center hover:bg-surface-container cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
          {confirmedOrder ? (
            <div className="bg-surface-container-low border border-outline-variant rounded p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-secondary">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <span className="font-mono text-mono-sm uppercase">BUILD RESERVATION LOGGED</span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Order #{confirmedOrder.orderId} Confirmed
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Our autoclave shaper team has reserved {confirmedOrder.itemCount} build{' '}
                {confirmedOrder.itemCount === 1 ? 'item' : 'items'} totaling{' '}
                <span className="font-mono text-on-surface tabular-nums">
                  ${confirmedOrder.total.toLocaleString()} USD
                </span>
                .
              </p>
              <div className="pt-3 border-t border-outline-variant flex items-center justify-between font-mono text-mono-sm">
                <span className="text-on-surface-variant">1% Kelp Rewilding Grant</span>
                <span className="text-secondary tabular-nums">
                  ${confirmedOrder.kelpContribution.toLocaleString()} USD
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 w-full py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container cursor-pointer"
              >
                Return to SeaCatz
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12 gap-4">
              <span className="material-symbols-outlined text-4xl text-outline" aria-hidden="true">
                shopping_bag
              </span>
              <div>
                <p className="font-headline text-title-lg text-on-surface">Your Build Bag is Empty</p>
                <p className="font-body text-body-sm text-on-surface-variant mt-1 max-w-xs">
                  Add hydrofoil hardware, SeaWear kits, or compute a custom quiver configuration.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onNavigate('fleet');
                  }}
                  className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-container cursor-pointer"
                >
                  Browse Fleet &amp; SeaWear
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onNavigate('fleet', 'quiver');
                  }}
                  className="px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface border border-outline-variant font-label text-label-md hover:bg-surface-container cursor-pointer"
                >
                  Open Quiver Tool
                </button>
              </div>
            </div>
          ) : (
            <>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="bg-surface-container-low border border-outline-variant rounded p-4 flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-mono-sm text-secondary">{item.kicker}</span>
                        <h3 className="font-headline text-title-md text-on-surface">{item.title}</h3>
                        {item.variant && (
                          <p className="font-mono text-mono-sm text-on-surface-variant mt-0.5">
                            Spec: {item.variant}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.title}`}
                        className="text-on-surface-variant hover:text-error p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
                      <div className="inline-flex items-center gap-1 bg-surface-container-lowest border border-outline-variant rounded-full p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono text-mono-sm text-on-surface px-2 tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="font-mono text-mono-md text-primary tabular-nums">
                        ${(item.unitPrice * item.quantity).toLocaleString()} USD
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <form onSubmit={handleCheckout} className="pt-4 border-t border-outline-variant flex flex-col gap-3">
                <span className="font-mono text-mono-sm text-primary uppercase">
                  PILOT DISPATCH DETAILS
                </span>
                <input
                  type="text"
                  required
                  value={pilotName}
                  onChange={(e) => setPilotName(e.target.value)}
                  placeholder="Pilot Full Name"
                  aria-label="Pilot Full Name"
                  className="w-full px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant font-body text-body-sm text-on-surface"
                />
                <input
                  type="email"
                  required
                  value={pilotEmail}
                  onChange={(e) => setPilotEmail(e.target.value)}
                  placeholder="pilot@seacatz.com"
                  aria-label="Pilot Email"
                  className="w-full px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant font-body text-body-sm text-on-surface"
                />
                <input
                  type="text"
                  required
                  value={shippingPort}
                  onChange={(e) => setShippingPort(e.target.value)}
                  placeholder="Delivery City / Coastal Outpost"
                  aria-label="Delivery City or Coastal Outpost"
                  className="w-full px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant font-body text-body-sm text-on-surface"
                />

                <div className="bg-surface-container-low border border-outline-variant rounded p-4 flex flex-col gap-2 mt-1">
                  <div className="flex items-center justify-between font-body text-body-sm text-on-surface-variant">
                    <span>1% for Giant Kelp Rewilding</span>
                    <span className="font-mono text-secondary tabular-nums">${kelpGrant} USD</span>
                  </div>
                  <div className="flex items-center justify-between font-headline text-title-md text-on-surface pt-2 border-t border-outline-variant">
                    <span>Build Total</span>
                    <span className="font-mono text-primary tabular-nums">
                      ${subtotal.toLocaleString()} USD
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-150 cursor-pointer"
                >
                  Confirm Build Order (${subtotal.toLocaleString()} USD)
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
