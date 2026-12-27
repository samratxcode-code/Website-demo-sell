import { useState } from 'react';
import { BadgeCheck } from 'lucide-react';
import { storeConfig } from '@/storeConfig';

export function PharmacistCard() {
  const [photoError, setPhotoError] = useState(false);
  const { pharmacist } = storeConfig;

  const initials = pharmacist.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <section
      id="pharmacist"
      className="no-print flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="border-b border-slate-200 pb-4">
        <p className="text-xs font-medium text-teal-800">
          Qualified Dispensing Personnel
        </p>
        <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900">
          Registered Pharmacist
        </h2>
      </div>

      {/* Portrait & Primary Identity */}
      <div className="mt-5 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-teal-700/20 bg-teal-50 sm:h-28 sm:w-28">
          {!photoError && pharmacist.photoUrl ? (
            <img
              src={pharmacist.photoUrl}
              alt={`Portrait of registered pharmacist ${pharmacist.fullName}`}
              referrerPolicy="no-referrer"
              onError={() => setPhotoError(true)}
              className="h-full w-full scale-105 object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-50 to-emerald-100 font-display text-2xl font-bold text-teal-800">
              {initials}
            </div>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
            {pharmacist.fullName}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-slate-700">
            {pharmacist.qualification}
          </p>
          <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
            <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
            <span>{pharmacist.verificationLabel}</span>
          </div>
        </div>
      </div>

      {/* Council Registration Details */}
      <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-slate-200 pt-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <dt className="text-xs font-medium text-slate-500">
            State Pharmacy Council Registration Number
          </dt>
          <dd className="mt-0.5 font-mono text-base font-semibold text-teal-800 tabular-nums">
            {pharmacist.registrationNumber}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-slate-500">Registering Council</dt>
          <dd className="mt-0.5 text-sm text-slate-800">{pharmacist.councilName}</dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-slate-500">Registration Valid Upto</dt>
          <dd className="mt-0.5 text-sm font-semibold text-emerald-800 tabular-nums">
            {pharmacist.renewalValidUpto}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-slate-500">Registered Since</dt>
          <dd className="mt-0.5 text-sm text-slate-800 tabular-nums">
            {pharmacist.registeredSince}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-slate-500">Supervision Duty Hours</dt>
          <dd className="mt-0.5 text-sm text-slate-800 tabular-nums">
            {pharmacist.dutyHours}
          </dd>
        </div>
      </dl>

      <p className="mt-auto pt-5 text-xs text-slate-500">
        Prescription medicines are dispensed solely under the supervision of the registered pharmacist.
      </p>
    </section>
  );
}
