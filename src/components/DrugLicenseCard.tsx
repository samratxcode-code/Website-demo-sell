import { FileText } from 'lucide-react';
import { storeConfig } from '@/storeConfig';

interface DrugLicenseCardProps {
  onOpenPreview: () => void;
}

export function DrugLicenseCard({ onOpenPreview }: DrugLicenseCardProps) {
  const { drugLicense } = storeConfig;

  return (
    <section
      id="license"
      className="no-print flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-medium text-teal-800">
            Statutory Licensing Record
          </p>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900">
            Drug License Details
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenPreview}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-teal-700 bg-teal-50/70 px-4 py-2 text-xs font-semibold text-teal-900 transition-colors duration-150 hover:bg-teal-700 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Preview Certificate</span>
        </button>
      </div>

      {/* License Holder Metadata */}
      <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium text-slate-500">License Holder Name</dt>
          <dd className="mt-0.5 text-sm font-semibold text-slate-900">
            {drugLicense.holderName}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-slate-500">Constitution / Type</dt>
          <dd className="mt-0.5 text-sm font-medium text-slate-800">
            {drugLicense.firmConstitution}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-slate-500">Validity Date</dt>
          <dd className="mt-0.5 text-sm font-semibold text-emerald-800 tabular-nums">
            {drugLicense.validitySummary}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-slate-500">Issuing Authority</dt>
          <dd className="mt-0.5 text-sm text-slate-700">
            {drugLicense.issuingAuthority}
          </dd>
        </div>
      </dl>

      {/* Valid Drug License Numbers List */}
      <div className="mt-6 border-t border-slate-200 pt-5">
        <h3 className="text-xs font-semibold text-slate-600">
          Valid Form 20 &amp; Form 21 License Numbers
        </h3>
        <div className="mt-3 divide-y divide-slate-100">
          {drugLicense.licenses.map((lic) => (
            <div key={lic.licenseNumber} className="py-3 first:pt-1 last:pb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-sm font-semibold text-slate-900">
                    {lic.formLabel}
                  </span>
                  <span className="font-mono text-sm font-medium text-teal-800 tabular-nums">
                    {lic.licenseNumber}
                  </span>
                </div>
                <span className="text-xs text-slate-500 tabular-nums">
                  Valid till {lic.validUpto}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {lic.category}
              </p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-auto pt-5 text-xs text-slate-500">
        Licensing Office: {drugLicense.districtOffice}
      </p>
    </section>
  );
}
