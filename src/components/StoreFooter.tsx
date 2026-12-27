import { ExternalLink, Phone } from 'lucide-react';
import { storeConfig } from '@/storeConfig';

export function StoreFooter() {
  return (
    <footer className="no-print border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-slate-600 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-medium text-slate-800">{storeConfig.store.exactName}</p>
          <p className="mt-1 text-slate-500">
            Powered by{' '}
            <a
              href={storeConfig.footer.poweredByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-teal-800 transition-colors hover:underline"
            >
              {storeConfig.footer.poweredByName}
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={storeConfig.store.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-slate-700 transition-colors hover:text-teal-800 whitespace-nowrap"
          >
            <span>Google Maps Directions</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          </a>

          <a
            href={`tel:${storeConfig.store.phoneTel}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-teal-800 transition-colors hover:text-teal-900 whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call Store</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
