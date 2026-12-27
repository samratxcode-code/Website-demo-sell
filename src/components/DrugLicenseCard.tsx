import { FileText } from 'lucide-react';
import { storeConfig } from '@/storeConfig';

interface DrugLicenseCardProps {
  onOpenPreview: () => void;
}

export function DrugLicenseCard({ onOpenPreview }: DrugLicenseCardProps) {
  const { drugLicense } = storeConfig;

  return (
    <article
      id="license"
      className="flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-[16px] font-bold text-slate-900">
          Form 20 &amp; 21 Drug Licenses
        </h3>
        <span className="font-mono text-xs font-semibold text-[#15803d]">
          ACTIVE
        </span>
      </header>

      <dl className="divide-y divide-slate-100 border-t border-slate-200 text-xs sm:text-[13px]">
        <div className="flex items-baseline justify-between gap-3 py-2">
          <dt className="text-slate-500 shrink-0">License Holder</dt>
          <dd className="text-right font-semibold text-slate-900">
            {drugLicense.holderName}
            <span className="ml-1 font-normal text-slate-500">({drugLicense.firmConstitution})</span>
          </dd>
        </div>

        {drugLicense.licenses.map((lic) => (
          <div key={lic.licenseNumber} className="flex items-baseline justify-between gap-3 py-2">
            <dt className="text-slate-500 shrink-0">{lic.formLabel}</dt>
            <dd className="text-right font-mono text-xs font-semibold text-slate-900 tabular-nums break-all">
              {lic.licenseNumber}
            </dd>
          </div>
        ))}

        <div className="flex items-baseline justify-between gap-3 py-2">
          <dt className="text-slate-500 shrink-0">Validity Period</dt>
          <dd className="text-right font-semibold text-[#15803d] tabular-nums">
            {drugLicense.validitySummary}
          </dd>
        </div>

        <div className="flex items-baseline justify-between gap-3 py-2">
          <dt className="text-slate-500 shrink-0">Issuing Authority</dt>
          <dd className="text-right text-slate-800">{drugLicense.issuingAuthority}</dd>
        </div>

        <div className="flex items-baseline justify-between gap-3 py-2">
          <dt className="text-slate-500 shrink-0">Premises Area</dt>
          <dd className="text-right text-slate-800">{drugLicense.premisesArea}</dd>
        </div>
      </dl>

      <footer className="mt-auto flex items-center justify-between gap-2 border-t border-slate-200 pt-3">
        <span className="text-[11px] text-slate-500">
          {drugLicense.districtOffice}
        </span>
        <button
          type="button"
          onClick={onOpenPreview}
          className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border border-[#047857] bg-white px-3.5 py-1.5 text-xs font-bold text-[#047857] transition-colors hover:bg-[#047857] hover:text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
        >
          <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>View Certificate</span>
        </button>
      </footer>
    </article>
  );
}
