import {
  BadgeCheck,
  CalendarClock,
  Clock,
  ExternalLink,
  FileBadge2,
  MapPin,
  Pill,
  Scale,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { storeConfig } from '@/storeConfig';

export function StoreOverview() {
  const primaryLicense = storeConfig.drugLicense.licenses[0];
  const fullAddress = `${storeConfig.store.addressLine1}, ${storeConfig.store.addressLine2}, ${storeConfig.store.city}, ${storeConfig.store.state} – ${storeConfig.store.pinCode}`;

  return (
    <section id="overview">
      {/* Rich Emerald Gradient Hero Banner */}
      <div className="bg-gradient-to-br from-[#064e3b] to-[#047857] text-white">
        <div className="mx-auto flex max-w-4xl flex-col gap-3.5 px-4 pt-5 pb-10 sm:px-6 sm:pt-7 sm:pb-12">
          {/* Top Gold/Cream Compliance Pill */}
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d97706] bg-[#fef3c7] px-3 py-1 text-[11px] font-bold tracking-wide text-[#92400e] uppercase">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{storeConfig.portalTitle} • Official Disclosure</span>
            </span>
          </div>

          {/* Store Name & Subtitle */}
          <div>
            <h1 className="font-display text-[26px] leading-tight font-bold tracking-tight text-white text-balance sm:text-4xl">
              {storeConfig.store.exactName}
            </h1>
            <p className="mt-1 text-[15px] text-emerald-50">
              {storeConfig.store.storeType}
            </p>
          </div>

          {/* Timings Row */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-white">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 shrink-0 text-emerald-200" aria-hidden="true" />
              <span className="tabular-nums">{storeConfig.store.timingsSummary}</span>
            </span>
            <span className="text-emerald-200/70" aria-hidden="true">|</span>
            <span className="text-emerald-50">{storeConfig.store.weeklyOff}</span>
          </div>

          {/* Translucent Dark Mandate Strip */}
          <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-slate-900/30 px-3.5 py-2">
            <Scale className="h-4 w-4 shrink-0 text-[#fef3c7]" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold text-white">
              FSDA Mandate: Circular {storeConfig.complianceCircular}
            </span>
          </div>

          {/* Clean Icon Metadata Rows */}
          <div className="flex flex-col gap-2.5 border-t border-white/20 pt-3.5 text-[13px]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-100" aria-hidden="true" />
                <span className="leading-snug text-white">{fullAddress}</span>
              </div>
              <a
                href={storeConfig.store.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/25 bg-slate-900/30 px-2.5 py-1 text-[11px] font-bold text-white transition-colors hover:bg-slate-900/50 whitespace-nowrap"
              >
                <span>Map link</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div className="flex items-center gap-2 text-emerald-50">
              <CalendarClock className="h-4 w-4 shrink-0 text-emerald-100" aria-hidden="true" />
              <span className="tabular-nums">
                Last Updated: <strong className="font-semibold text-white">{storeConfig.lastUpdatedDate}</strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <FileBadge2 className="h-4 w-4 shrink-0 text-emerald-100" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold text-white sm:text-[13px]">
                DL No: {primaryLicense?.licenseNumber}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 4-Column Quick Stats Strip */}
      <div className="mx-auto -mt-5 max-w-4xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          <div className="flex flex-col items-center justify-center gap-1 rounded-[10px] border border-slate-200 bg-white px-2 py-3 text-center shadow-xs">
            <Pill className="h-4.5 w-4.5 text-[#047857]" aria-hidden="true" />
            <span className="font-display text-[13px] font-bold text-slate-900 tabular-nums">
              {storeConfig.medicines.length} Items
            </span>
            <span className="text-[11px] text-slate-500">Listed Meds</span>
          </div>

          <div className="flex flex-col items-center justify-center gap-1 rounded-[10px] border border-slate-200 bg-white px-2 py-3 text-center shadow-xs">
            <BadgeCheck className="h-4.5 w-4.5 text-[#15803d]" aria-hidden="true" />
            <span className="font-display text-[13px] font-bold text-slate-900">
              Form 20/21
            </span>
            <span className="text-[11px] text-slate-500">Active License</span>
          </div>

          <div className="flex flex-col items-center justify-center gap-1 rounded-[10px] border border-slate-200 bg-white px-2 py-3 text-center shadow-xs">
            <UserCheck className="h-4.5 w-4.5 text-[#047857]" aria-hidden="true" />
            <span className="font-display text-[13px] font-bold text-slate-900">
              {storeConfig.pharmacist.qualification}
            </span>
            <span className="text-[11px] text-slate-500">Pharmacist</span>
          </div>

          <div className="flex flex-col items-center justify-center gap-1 rounded-[10px] border border-slate-200 bg-white px-2 py-3 text-center shadow-xs">
            <CalendarClock className="h-4.5 w-4.5 text-[#d97706]" aria-hidden="true" />
            <span className="font-display text-[13px] font-bold text-slate-900 tabular-nums">
              {primaryLicense?.validUpto}
            </span>
            <span className="text-[11px] text-slate-500">Valid Upto</span>
          </div>
        </div>
      </div>
    </section>
  );
}
