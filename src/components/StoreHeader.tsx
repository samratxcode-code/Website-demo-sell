import { useState } from 'react';
import { BadgeCheck, Cross, Menu, Phone, X } from 'lucide-react';
import { storeConfig } from '@/storeConfig';

const NAV_LINKS = [
  { href: '#overview', label: 'Store Overview & Status' },
  { href: '#stock-list', label: `Weekly Stock List (${storeConfig.medicines.length})` },
  { href: '#pharmacist', label: 'Registered Pharmacist' },
  { href: '#license', label: 'Drug License Details' },
  { href: '#helpline', label: 'UP FSDA Consumer Helpline' },
];

export function StoreHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand Identity */}
        <a
          href="#overview"
          className="flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#047857] text-white shadow-xs"
            aria-hidden="true"
          >
            <Cross className="h-4.5 w-4.5 fill-current" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="font-display text-[15px] leading-tight font-bold text-slate-900 truncate sm:text-base">
              {storeConfig.store.shortWordmark}
            </span>
            <span className="flex items-center gap-1 text-[11px] font-bold text-[#15803d]">
              <BadgeCheck className="h-3.5 w-3.5 shrink-0 fill-[#15803d] text-white" aria-hidden="true" />
              <span>Verified</span>
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 text-[13px] font-semibold text-slate-600"
        >
          <a href="#stock-list" className="hover:text-[#047857] whitespace-nowrap">
            Stock List
          </a>
          <a href="#pharmacist" className="hover:text-[#047857] whitespace-nowrap">
            Pharmacist
          </a>
          <a href="#license" className="hover:text-[#047857] whitespace-nowrap">
            License
          </a>
          <a href="#helpline" className="hover:text-[#047857] whitespace-nowrap">
            Helpline
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`tel:${storeConfig.store.phoneTel}`}
            className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-[#047857] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#064e3b] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Call Store</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="portal-nav-drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-50 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
          >
            {menuOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slide-down Navigation Drawer */}
      {menuOpen && (
        <nav
          id="portal-nav-drawer"
          aria-label="Portal sections"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <ul className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {NAV_LINKS.map((item, index) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-4 py-2.5 text-[13px] transition-colors hover:bg-slate-50 ${
                    index === 0
                      ? 'bg-slate-50 font-bold text-[#047857]'
                      : 'font-medium text-slate-800'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
