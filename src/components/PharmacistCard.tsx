import { useState } from 'react';
import { BadgeCheck, CheckCircle2 } from 'lucide-react';
import { storeConfig } from '@/storeConfig';

export function PharmacistCard() {
  const [photoError, setPhotoError] = useState(false);
  const [showVerifiedBanner, setShowVerifiedBanner] = useState(false);
  const { pharmacist } = storeConfig;

  const initials = pharmacist.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div id="pharmacist" className="flex flex-col gap-3">
      <article className="flex h-full flex-col gap-3.5 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <header className="flex items-start gap-3.5">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-24 sm:w-24">
            {!photoError && pharmacist.photoUrl ? (
              <img
                src={pharmacist.photoUrl}
                alt={`Registered pharmacist ${pharmacist.fullName}`}
                referrerPolicy="no-referrer"
                onError={() => setPhotoError(true)}
                className="h-full w-full scale-110 object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-emerald-50 font-display text-xl font-bold text-[#047857]">
                {initials}
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-display text-[16px] leading-snug font-bold text-slate-900">
              {pharmacist.fullName}, {pharmacist.qualification}
            </h3>
            <p className="mt-0.5 text-xs leading-snug text-slate-600">
              Registered Pharmacist • {pharmacist.councilName}
            </p>
            <div className="mt-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#dcfce7] px-2.5 py-0.5 text-[11px] font-bold text-[#15803d]">
                <BadgeCheck className="h-3.5 w-3.5 shrink-0 fill-[#15803d] text-white" aria-hidden="true" />
                <span>{pharmacist.verificationLabel}</span>
              </span>
            </div>
          </div>
        </header>

        <p className="text-[13px] leading-relaxed text-slate-600">
          Supervision duty hours: <strong className="font-semibold text-slate-800 tabular-nums">{pharmacist.dutyHours}</strong>. Registered since{' '}
          <span className="tabular-nums">{pharmacist.registeredSince}</span>.
        </p>

        <footer className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
          <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
            REG: {pharmacist.registrationNumber}
          </span>
          <button
            type="button"
            onClick={() => setShowVerifiedBanner((prev) => !prev)}
            className="inline-flex min-h-[34px] items-center justify-center rounded-full bg-[#047857] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#064e3b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
          >
            Verify
          </button>
        </footer>
      </article>

      {showVerifiedBanner && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-xl border border-[#15803d] bg-[#dcfce7] px-3.5 py-2.5 text-xs font-medium text-[#15803d]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {pharmacist.councilName} record <strong className="font-mono font-semibold">#{pharmacist.registrationNumber}</strong> is active and valid through{' '}
            <strong className="tabular-nums">{pharmacist.renewalValidUpto}</strong>.
          </span>
        </div>
      )}
    </div>
  );
}
