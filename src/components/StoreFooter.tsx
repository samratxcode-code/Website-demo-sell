import { ExternalLink, Phone } from 'lucide-react';
import { storeConfig } from '@/storeConfig';

export function StoreFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-2.5 px-4 py-5 text-center text-xs sm:flex-row sm:px-6 sm:text-left">
        <div>
          <p className="font-display text-[13px] font-bold text-slate-900">
            {storeConfig.store.exactName} • Public Disclosure Portal
          </p>
          <p className="mt-0.5 text-slate-500">
            Powered by{' '}
            <a
              href={storeConfig.footer.poweredByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#047857] hover:underline"
            >
              {storeConfig.footer.poweredByName}
            </a>{' '}
            • {storeConfig.complianceCircular}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={storeConfig.store.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-[#047857] whitespace-nowrap"
          >
            <span>Google Maps Directions</span>
            <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
          </a>

          <a
            href={`tel:${storeConfig.store.phoneTel}`}
            className="inline-flex items-center gap-1 font-bold text-[#047857] hover:text-[#064e3b] whitespace-nowrap"
          >
            <Phone className="h-3 w-3" aria-hidden="true" />
            <span>Call Store</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
