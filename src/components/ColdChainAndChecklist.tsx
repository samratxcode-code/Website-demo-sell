import { useState } from 'react';
import { CheckCircle2, Snowflake } from 'lucide-react';
import { storeConfig } from '@/storeConfig';

export function ColdChainAndChecklist() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {/* Cold Chain Storage Proof Photo Card */}
      <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="h-40 w-full bg-slate-100 sm:h-44">
          {!imgError && storeConfig.coldChain.photoUrl ? (
            <img
              src={storeConfig.coldChain.photoUrl}
              alt="Medical-grade pharmacy cold chain storage refrigerator"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-amber-50 to-slate-100 text-[#d97706]">
              <Snowflake className="h-9 w-9 opacity-75" aria-hidden="true" />
              <span className="text-xs font-semibold text-slate-600">
                {storeConfig.coldChain.title}
              </span>
            </div>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-200 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-1.5">
            <Snowflake className="h-4 w-4 shrink-0 text-[#d97706]" aria-hidden="true" />
            <span className="truncate text-xs font-bold text-slate-900 sm:text-[13px]">
              {storeConfig.coldChain.title}
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-[#dcfce7] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#15803d] tabular-nums whitespace-nowrap">
            {storeConfig.coldChain.tempLabel}
          </span>
        </div>
      </article>

      {/* Visual Compliance Checklist */}
      <ul className="flex h-full flex-col justify-center divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        {storeConfig.complianceChecklist.map((point) => (
          <li
            key={point}
            className="flex flex-1 items-center gap-3 px-4 py-3.5 sm:px-5"
          >
            <CheckCircle2
              className="h-5 w-5 shrink-0 fill-[#15803d] text-white"
              aria-hidden="true"
            />
            <span className="text-[13px] font-semibold text-slate-900 sm:text-sm">
              {point}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
