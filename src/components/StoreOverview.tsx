import { useState } from 'react';
import {
  Building2,
  CalendarClock,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { storeConfig } from '@/storeConfig';

export function StoreOverview() {
  const [imageError, setImageError] = useState(false);

  const primaryForm20 = storeConfig.drugLicense.licenses[0];
  const fullAddress = `${storeConfig.store.addressLine1}, ${storeConfig.store.addressLine2}, ${storeConfig.store.city}, ${storeConfig.store.state} – ${storeConfig.store.pinCode}`;

  return (
    <section
      id="overview"
      className="no-print border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Compliance Header Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-teal-800">
            <ShieldCheck className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
            <span>{storeConfig.portalTitle}</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
              {storeConfig.complianceCircular}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
            <CalendarClock className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
            <span>Last Updated:</span>
            <time className="font-semibold text-slate-900 tabular-nums">
              {storeConfig.lastUpdatedDate}
            </time>
          </div>
        </div>

        {/* Two-column Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div>
              <p className="text-xs font-medium text-slate-500">
                {storeConfig.store.storeType} · {storeConfig.complianceAuthority}
              </p>

              <h1 className="mt-2.5 text-balance font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.15]">
                {storeConfig.store.exactName}
              </h1>

              <dl className="mt-6 space-y-3.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-teal-700"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="sr-only">Licensed Full Address</dt>
                    <dd className="text-slate-800">{fullAddress}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-1 h-4 w-4 shrink-0 text-teal-700"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="sr-only">Store Timings</dt>
                    <dd className="text-slate-800">
                      <span>{storeConfig.store.timingsSummary}</span>
                      <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                      <span className="text-slate-600">{storeConfig.store.weeklyOff}</span>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`tel:${storeConfig.store.phoneTel}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{storeConfig.store.phoneDisplay}</span>
              </a>

              <a
                href={storeConfig.store.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-teal-700 hover:bg-teal-50/40 hover:text-teal-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <span>Google Maps Directions</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Clean framed pharmacy interior photo */}
          <div className="lg:col-span-5">
            <div className="h-56 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-64 lg:h-full lg:min-h-[260px]">
              {!imageError && storeConfig.store.storePhotoUrl ? (
                <img
                  src={storeConfig.store.storePhotoUrl}
                  alt={`Interior counter of ${storeConfig.store.exactName}`}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-teal-50 to-slate-100 p-6 text-center">
                  <Building2 className="h-10 w-10 text-teal-700/70" aria-hidden="true" />
                  <p className="text-sm font-medium text-slate-700">
                    {storeConfig.store.exactName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {storeConfig.store.city}, {storeConfig.store.state}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Clean 4-column disclosure summary strip */}
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-slate-200 pt-6 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Primary Drug License</p>
            <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums break-all">
              {primaryForm20?.licenseNumber}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">License Validity</p>
            <p className="mt-1 text-sm font-semibold text-emerald-800 tabular-nums">
              {storeConfig.drugLicense.validitySummary}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Pharmacist Reg. No.</p>
            <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
              {storeConfig.pharmacist.registrationNumber}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Listed Stock Items</p>
            <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
              {storeConfig.medicines.length} Weekly Entries
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
