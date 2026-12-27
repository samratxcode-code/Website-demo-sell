import { useEffect, useState } from 'react';
import { ExternalLink, FileCheck2, ShieldCheck, X } from 'lucide-react';
import { storeConfig } from '@/storeConfig';

interface LicenseModalProps {
  open: boolean;
  onClose: () => void;
}

export function LicenseModal({ open, onClose }: LicenseModalProps) {
  const [assetError, setAssetError] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const { drugLicense, store, complianceCircular, complianceAuthority } = storeConfig;
  const hasExternalFile =
    Boolean(drugLicense.certificateUrl.trim()) &&
    drugLicense.certificateFileType !== 'specimen' &&
    !assetError;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="license-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <div className="min-w-0">
            <h2
              id="license-modal-title"
              className="font-display text-base font-bold text-slate-900 truncate sm:text-lg"
            >
              Drug License Certificate Preview
            </h2>
            <p className="text-xs text-slate-500">
              {store.exactName} · {complianceCircular}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto bg-slate-50 p-4 sm:p-6">
          {hasExternalFile ? (
            drugLicense.certificateFileType === 'pdf' ? (
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <iframe
                  src={drugLicense.certificateUrl}
                  title="Uploaded Drug License Certificate PDF"
                  className="h-[60vh] w-full"
                />
                <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
                  <span>PDF Certificate Document</span>
                  <a
                    href={drugLicense.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-teal-700 hover:underline"
                  >
                    <span>Open PDF in new tab</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white p-2">
                <img
                  src={drugLicense.certificateUrl}
                  alt={`Scanned Drug License certificate for ${store.exactName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setAssetError(true)}
                  className="mx-auto max-h-[65vh] w-auto rounded object-contain"
                />
              </div>
            )
          ) : (
            /* Dynamic Official-Format Specimen Preview */
            <div className="rounded-lg border border-slate-300 bg-white p-5 sm:p-7">
              <div className="border-b-2 border-teal-800 pb-4 text-center">
                <p className="text-[11px] font-semibold tracking-wider text-teal-800 uppercase">
                  Government of Uttar Pradesh
                </p>
                <p className="mt-1 font-display text-lg font-bold text-slate-900">
                  {complianceAuthority}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Licence to Sell, Stock or Exhibit or Offer for Sale, or Distribute by Retail Drugs
                </p>
                <p className="mt-2 font-mono text-[11px] font-medium text-slate-500">
                  Specimen Preview · Replace certificateUrl in storeConfig.ts with scanned copy
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2 sm:text-sm">
                <div>
                  <p className="text-slate-500">Name of Licensed Firm</p>
                  <p className="mt-0.5 font-semibold text-slate-900">{store.exactName}</p>
                </div>
                <div>
                  <p className="text-slate-500">License Holder / Proprietor</p>
                  <p className="mt-0.5 font-semibold text-slate-900">{drugLicense.holderName}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-slate-500">Licensed Premises Address</p>
                  <p className="mt-0.5 text-slate-800">
                    {store.addressLine1}, {store.addressLine2}, {store.city}, {store.state} – {store.pinCode}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Approved Premises Area</p>
                  <p className="mt-0.5 text-slate-800">{drugLicense.premisesArea}</p>
                </div>
                <div>
                  <p className="text-slate-500">Registered Pharmacist on Record</p>
                  <p className="mt-0.5 text-slate-800">
                    {storeConfig.pharmacist.fullName} ({storeConfig.pharmacist.registrationNumber})
                  </p>
                </div>
              </div>

              <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-3 py-2.5 font-semibold">Form</th>
                      <th className="px-3 py-2.5 font-semibold">License Number</th>
                      <th className="px-3 py-2.5 font-semibold">Issued On</th>
                      <th className="px-3 py-2.5 font-semibold">Valid Upto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {drugLicense.licenses.map((lic) => (
                      <tr key={lic.licenseNumber}>
                        <td className="px-3 py-2.5 font-semibold whitespace-nowrap">{lic.formLabel}</td>
                        <td className="px-3 py-2.5 font-mono font-medium text-teal-800 tabular-nums whitespace-nowrap">
                          {lic.licenseNumber}
                        </td>
                        <td className="px-3 py-2.5 tabular-nums whitespace-nowrap">{lic.issueDate}</td>
                        <td className="px-3 py-2.5 font-semibold text-emerald-800 tabular-nums whitespace-nowrap">
                          {lic.validUpto}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4 text-xs text-slate-600">
                <div className="flex items-center gap-2 text-emerald-800">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-medium">
                    Public Disclosure Format · {complianceCircular}
                  </span>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-800">{drugLicense.issuingAuthority}</p>
                  <p className="text-[11px] text-slate-500">{drugLicense.districtOffice}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3.5">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <FileCheck2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>Original hardcopy is also displayed at the store counter.</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
