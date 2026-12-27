import { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-gradient-to-r from-[#064e3b] to-[#047857] px-4 py-3.5 text-white sm:px-5">
          <div className="min-w-0">
            <h2
              id="license-modal-title"
              className="font-display text-sm font-bold truncate sm:text-base"
            >
              Drug License Certificate Preview
            </h2>
            <p className="text-xs text-emerald-100 truncate">
              {store.exactName} • {complianceCircular}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto bg-slate-50 p-4 sm:p-5">
          {hasExternalFile ? (
            drugLicense.certificateFileType === 'pdf' ? (
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <iframe
                  src={drugLicense.certificateUrl}
                  title="Uploaded Drug License Certificate PDF"
                  className="h-[60vh] w-full"
                />
                <div className="flex items-center justify-between border-t border-slate-200 px-4 py-2.5 text-xs text-slate-600">
                  <span>PDF Certificate Document</span>
                  <a
                    href={drugLicense.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#047857] hover:underline"
                  >
                    <span>Open PDF</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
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
                  className="mx-auto max-h-[65vh] w-auto object-contain"
                />
              </div>
            )
          ) : (
            <div className="rounded-lg border border-slate-300 bg-white p-5 sm:p-6">
              <div className="border-b-2 border-[#064e3b] pb-3 text-center">
                <p className="text-[11px] font-bold tracking-wider text-[#047857] uppercase">
                  Government of Uttar Pradesh
                </p>
                <p className="mt-1 font-display text-base font-bold text-slate-900 sm:text-lg">
                  {complianceAuthority}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Licence to Sell, Stock or Exhibit or Offer for Sale, or Distribute Drugs by Retail
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-slate-500">
                  Specimen Preview • Set certificateUrl in storeConfig.ts to show scanned copy
                </p>
              </div>

              <table className="mt-4 w-full border-collapse text-left text-xs">
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th className="w-36 py-2 pr-3 font-semibold text-slate-500 sm:w-40">Licensed Firm</th>
                    <td className="py-2 font-bold text-slate-900">{store.exactName}</td>
                  </tr>
                  <tr>
                    <th className="py-2 pr-3 font-semibold text-slate-500">License Holder</th>
                    <td className="py-2 font-bold text-slate-900">{drugLicense.holderName}</td>
                  </tr>
                  <tr>
                    <th className="py-2 pr-3 font-semibold text-slate-500">Premises Address</th>
                    <td className="py-2 text-slate-800">
                      {store.addressLine1}, {store.addressLine2}, {store.city}, {store.state} – {store.pinCode}
                    </td>
                  </tr>
                  <tr>
                    <th className="py-2 pr-3 font-semibold text-slate-500">Pharmacist</th>
                    <td className="py-2 text-slate-800">
                      {storeConfig.pharmacist.fullName} ({storeConfig.pharmacist.registrationNumber})
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="mt-4 overflow-x-auto rounded-md border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-3 py-2 font-bold">Form</th>
                      <th className="px-3 py-2 font-bold">License Number</th>
                      <th className="px-3 py-2 font-bold">Issued</th>
                      <th className="px-3 py-2 font-bold">Valid Upto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {drugLicense.licenses.map((lic) => (
                      <tr key={lic.licenseNumber}>
                        <td className="px-3 py-2 font-bold whitespace-nowrap">{lic.formLabel}</td>
                        <td className="px-3 py-2 font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                          {lic.licenseNumber}
                        </td>
                        <td className="px-3 py-2 tabular-nums whitespace-nowrap">{lic.issueDate}</td>
                        <td className="px-3 py-2 font-bold text-[#15803d] tabular-nums whitespace-nowrap">
                          {lic.validUpto}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-[11px] text-slate-600">
                <span>Ref: {complianceCircular}</span>
                <span className="font-bold text-slate-800">{drugLicense.issuingAuthority}</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3 sm:px-5">
          <p className="text-xs text-slate-500">
            Original certificate is displayed at the billing counter.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[36px] items-center justify-center rounded-full bg-[#047857] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#064e3b]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
