import { storeConfig } from '@/storeConfig';
import { QrCodeSvg } from './QrCodeSvg';
import type { PosterFormat } from './CounterQrSection';

interface PrintableCounterPosterProps {
  portalUrl: string;
  posterFormat: PosterFormat;
}

/**
 * Hidden on screen, strictly rendered when printing via @media print CSS.
 * Contains ONLY the store name, UP FSDA compliance note, QR code, and website link.
 */
export function PrintableCounterPoster({
  portalUrl,
  posterFormat,
}: PrintableCounterPosterProps) {
  const isA5 = posterFormat === 'a5';

  return (
    <div
      className="print-only-poster hidden bg-white text-center text-slate-900"
      aria-hidden="true"
    >
      <div
        className={`mx-auto flex flex-col items-center justify-between rounded-2xl border-2 border-teal-800 bg-white ${
          isA5 ? 'max-w-[138mm] p-8' : 'max-w-[175mm] p-12'
        }`}
      >
        <div className="w-full border-b border-slate-200 pb-6">
          <p className="text-xs font-semibold tracking-wider text-teal-800 uppercase">
            {storeConfig.portalTitle}
          </p>
          <h1
            className={`mt-3 font-display font-bold tracking-tight text-slate-900 ${
              isA5 ? 'text-2xl' : 'text-4xl'
            }`}
          >
            {storeConfig.store.exactName}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            Published in compliance with UP FSDA public disclosure circular{' '}
            <strong className="font-mono font-semibold text-slate-900">
              {storeConfig.complianceCircular}
            </strong>
          </p>
        </div>

        <div className="my-8 flex flex-col items-center">
          <div className="rounded-xl border border-slate-300 bg-white p-4">
            <QrCodeSvg
              value={portalUrl}
              size={isA5 ? 240 : 310}
              title={`QR code for ${storeConfig.store.exactName}`}
            />
          </div>
          <p className={`mt-5 font-semibold text-slate-900 ${isA5 ? 'text-base' : 'text-xl'}`}>
            Scan to View Drug License, Pharmacist Details &amp; Weekly Stock
          </p>
        </div>

        <div className="w-full border-t border-slate-200 pt-5">
          <p className="text-xs font-medium text-slate-500">Website Link</p>
          <p
            className={`mt-1 font-mono font-medium text-teal-900 break-all ${
              isA5 ? 'text-xs' : 'text-sm'
            }`}
          >
            {portalUrl}
          </p>
        </div>
      </div>
    </div>
  );
}
