import { useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';
import { storeConfig } from '@/storeConfig';
import { QrCodeSvg } from './QrCodeSvg';

export type PosterFormat = 'a4' | 'a5';

interface CounterQrSectionProps {
  portalUrl: string;
  posterFormat: PosterFormat;
  onPosterFormatChange: (format: PosterFormat) => void;
}

export function CounterQrSection({
  portalUrl,
  posterFormat,
  onPosterFormatChange,
}: CounterQrSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(portalUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted iframe clipboard contexts
      const input = document.createElement('input');
      input.value = portalUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrintPoster = () => {
    window.print();
  };

  return (
    <section
      id="qr-poster"
      className="no-print rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left instructions & actions */}
        <div className="lg:col-span-7">
          <p className="text-xs font-medium text-teal-800">
            Billing Counter Display
          </p>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Printable Counter QR Code
          </h2>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600">
            Display this scannable QR code at the billing counter so customers and UP FSDA
            inspectors can view your Drug License details, registered pharmacist record, and weekly
            medicine stock list directly on their mobile phone.
          </p>

          {/* Portal URL Box */}
          <div className="mt-5">
            <label className="block text-xs font-medium text-slate-500">
              Public Disclosure Link
            </label>
            <div className="mt-1.5 flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-slate-800 break-all">
                {portalUrl}
              </div>
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-teal-700 hover:bg-teal-50/40 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                    <span className="text-emerald-800">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Print Controls */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePrintPoster}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Print Counter Poster</span>
            </button>

            <div
              role="group"
              aria-label="Counter poster print size"
              className="inline-flex rounded-lg bg-slate-100 p-1"
            >
              <button
                type="button"
                onClick={() => onPosterFormatChange('a4')}
                aria-pressed={posterFormat === 'a4'}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  posterFormat === 'a4'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                A4 Size
              </button>
              <button
                type="button"
                onClick={() => onPosterFormatChange('a5')}
                aria-pressed={posterFormat === 'a5'}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  posterFormat === 'a5'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                A5 Standee
              </button>
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            Printing outputs only a neat {posterFormat.toUpperCase()} standee with your store name,
            FSDA circular note ({storeConfig.complianceCircular}), QR code, and website link.
          </p>
        </div>

        {/* Right live QR preview card */}
        <div className="flex flex-col items-center justify-center lg:col-span-5">
          <div className="flex w-full max-w-xs flex-col items-center rounded-xl border border-slate-200 bg-slate-50/70 p-6 text-center">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <QrCodeSvg
                value={portalUrl}
                size={196}
                title={`Scan to open UP FSDA public disclosure portal for ${storeConfig.store.exactName}`}
                className="h-auto w-full max-w-[196px]"
              />
            </div>

            <p className="mt-4 font-display text-sm font-bold text-slate-900">
              {storeConfig.store.exactName}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Scan for Drug License &amp; Weekly Stock
            </p>
            <p className="mt-2 font-mono text-[11px] text-teal-800 break-all">
              {portalUrl}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
