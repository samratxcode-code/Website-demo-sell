import { useState } from 'react';
import { ArrowLeft, Check, Copy, Printer, ShieldCheck } from 'lucide-react';
import { storeConfig } from '@/storeConfig';
import { QrCodeSvg } from './QrCodeSvg';

type PosterSize = 'a4' | 'a5';

interface PosterPageProps {
  portalUrl: string;
}

/**
 * Hidden standalone printable counter poster view.
 * Accessible strictly via ?poster=true so regular QR-scanning customers never see it.
 */
export function PosterPage({ portalUrl }: PosterPageProps) {
  const [size, setSize] = useState<PosterSize>('a4');
  const [copied, setCopied] = useState(false);

  const isA5 = size === 'a5';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portalUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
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

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* Screen-only toolbar */}
      <div className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a
            href={portalUrl}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-[#047857] whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Disclosure Portal</span>
          </a>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Poster print size"
              className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-0.5"
            >
              <button
                type="button"
                onClick={() => setSize('a4')}
                aria-pressed={size === 'a4'}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  size === 'a4'
                    ? 'bg-[#047857] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                A4
              </button>
              <button
                type="button"
                onClick={() => setSize('a5')}
                aria-pressed={size === 'a5'}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  size === 'a5'
                    ? 'bg-[#047857] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                A5 Standee
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#15803d]" aria-hidden="true" />
                  <span className="text-[#15803d]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[#047857] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#064e3b]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print Counter Poster</span>
            </button>
          </div>
        </div>
      </div>

      {/* Printable A4 / A5 Standee Sheet */}
      <main className="px-4 py-8 sm:py-12 print:p-0">
        <div
          className={`poster-print-sheet mx-auto flex flex-col items-center justify-between overflow-hidden rounded-2xl border-2 border-[#064e3b] bg-white text-center shadow-sm ${
            isA5 ? 'max-w-[138mm]' : 'max-w-[178mm]'
          }`}
        >
          <div className="w-full bg-gradient-to-br from-[#064e3b] to-[#047857] px-8 py-7 text-white sm:py-9">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d97706] bg-[#fef3c7] px-3 py-1 text-[11px] font-bold tracking-wide text-[#92400e] uppercase">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{storeConfig.portalTitle}</span>
            </span>

            <h1
              className={`mt-4 font-display font-bold tracking-tight text-white ${
                isA5 ? 'text-2xl' : 'text-3xl sm:text-4xl'
              }`}
            >
              {storeConfig.store.exactName}
            </h1>
            <p className="mt-2 font-mono text-xs font-semibold text-emerald-100">
              FSDA Mandate: Circular {storeConfig.complianceCircular}
            </p>
          </div>

          <div className={`flex flex-col items-center px-8 ${isA5 ? 'py-7' : 'py-10'}`}>
            <div className="rounded-xl border-2 border-slate-200 bg-white p-4">
              <QrCodeSvg
                value={portalUrl}
                size={isA5 ? 230 : 300}
                title={`Scan to open disclosure portal for ${storeConfig.store.exactName}`}
              />
            </div>
            <p className={`mt-5 font-bold text-slate-900 ${isA5 ? 'text-sm' : 'text-base sm:text-lg'}`}>
              Scan for Drug License, Pharmacist Details &amp; Weekly Stock List
            </p>
          </div>

          <div className="w-full border-t border-slate-200 bg-slate-50 px-8 py-4">
            <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
              Portal Link
            </p>
            <p
              className={`mt-1 font-mono font-semibold text-[#047857] break-all ${
                isA5 ? 'text-xs' : 'text-xs sm:text-sm'
              }`}
            >
              {portalUrl}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
