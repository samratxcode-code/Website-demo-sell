import { useState } from 'react';
import {
  BadgeCheck,
  Headphones,
  Navigation,
  Phone,
  Store,
} from 'lucide-react';
import { storeConfig } from '@/storeConfig';

export function StorefrontQuickActions() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-label="Storefront counter preview and quick actions"
      className="flex flex-col gap-3.5"
    >
      {/* Visual Storefront / Dispensing Counter Card */}
      <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="relative h-48 w-full bg-slate-100 sm:h-60">
          {!imgError && storeConfig.store.storefrontPhotoUrl ? (
            <img
              src={storeConfig.store.storefrontPhotoUrl}
              alt={`${storeConfig.store.exactName} dispensing counter in ${storeConfig.store.city}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-emerald-50 to-slate-100 text-[#047857]">
              <Store className="h-10 w-10 opacity-70" aria-hidden="true" />
              <span className="text-xs font-semibold text-slate-600">
                {storeConfig.store.exactName}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-4 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <Store className="h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
            <span className="truncate text-xs font-bold text-slate-900 sm:text-[13px]">
              {storeConfig.store.storefrontCaption}
            </span>
          </div>

          <span className="shrink-0 rounded-full bg-[#dcfce7] px-2.5 py-0.5 text-[11px] font-bold text-[#15803d] whitespace-nowrap">
            GST Billing
          </span>
        </div>
      </article>

      {/* 4-Column Visual Quick Action Medallions */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
        <a
          href={`tel:${storeConfig.store.phoneTel}`}
          className="flex flex-col items-center gap-1.5 rounded-[10px] border border-slate-200 bg-white px-2 py-3 text-center shadow-xs transition-colors hover:border-[#047857]/40 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#047857]/10 text-[#047857]">
            <Phone className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="text-[11px] font-bold text-slate-900 sm:text-xs">
            Call Store
          </span>
        </a>

        <a
          href={storeConfig.store.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1.5 rounded-[10px] border border-slate-200 bg-white px-2 py-3 text-center shadow-xs transition-colors hover:border-[#047857]/40 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#047857]/10 text-[#047857]">
            <Navigation className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="text-[11px] font-bold text-slate-900 sm:text-xs">
            Directions
          </span>
        </a>

        <a
          href="#pharmacist"
          className="flex flex-col items-center gap-1.5 rounded-[10px] border border-slate-200 bg-white px-2 py-3 text-center shadow-xs transition-colors hover:border-[#15803d]/40 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dcfce7] text-[#15803d]">
            <BadgeCheck className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="text-[11px] font-bold text-slate-900 sm:text-xs">
            Pharmacist
          </span>
        </a>

        <a
          href="#helpline"
          className="flex flex-col items-center gap-1.5 rounded-[10px] border border-slate-200 bg-white px-2 py-3 text-center shadow-xs transition-colors hover:border-[#d97706]/50 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fef3c7] text-[#92400e]">
            <Headphones className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="text-[11px] font-bold text-slate-900 sm:text-xs">
            Helpline
          </span>
        </a>
      </div>
    </section>
  );
}
