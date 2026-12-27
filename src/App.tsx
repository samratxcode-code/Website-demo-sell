import { useEffect, useState } from 'react';
import { storeConfig } from '@/storeConfig';
import { StoreHeader } from './components/StoreHeader';
import { StoreOverview } from './components/StoreOverview';
import { DrugLicenseCard } from './components/DrugLicenseCard';
import { PharmacistCard } from './components/PharmacistCard';
import { MedicineStockList } from './components/MedicineStockList';
import { CounterQrSection, type PosterFormat } from './components/CounterQrSection';
import { StoreFooter } from './components/StoreFooter';
import { LicenseModal } from './components/LicenseModal';
import { PrintableCounterPoster } from './components/PrintableCounterPoster';

function resolvePortalUrl(): string {
  const override = storeConfig.publicUrlOverride.trim();
  if (override) return override;
  if (typeof window !== 'undefined') {
    const cleanPath = window.location.pathname === '/' ? '' : window.location.pathname;
    return `${window.location.origin}${cleanPath}`;
  }
  return 'https://example.in';
}

export default function App() {
  const [licenseModalOpen, setLicenseModalOpen] = useState(false);
  const [posterFormat, setPosterFormat] = useState<PosterFormat>('a4');
  const [portalUrl, setPortalUrl] = useState<string>(resolvePortalUrl);

  useEffect(() => {
    document.title = `${storeConfig.store.exactName} — ${storeConfig.portalTitle}`;
    setPortalUrl(resolvePortalUrl());
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <StoreHeader />

      <main className="no-print">
        <StoreOverview />

        <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          {/* Drug License & Registered Pharmacist Side-by-Side on Desktop */}
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            <DrugLicenseCard onOpenPreview={() => setLicenseModalOpen(true)} />
            <PharmacistCard />
          </div>

          {/* Searchable & Filterable Weekly Medicine Stock List */}
          <MedicineStockList />

          {/* Printable Counter QR Code Section */}
          <CounterQrSection
            portalUrl={portalUrl}
            posterFormat={posterFormat}
            onPosterFormatChange={setPosterFormat}
          />
        </div>
      </main>

      <StoreFooter />

      {/* Drug License Certificate Preview Modal */}
      <LicenseModal
        open={licenseModalOpen}
        onClose={() => setLicenseModalOpen(false)}
      />

      {/* Print-only A4/A5 Billing Counter Poster */}
      <PrintableCounterPoster
        portalUrl={portalUrl}
        posterFormat={posterFormat}
      />
    </div>
  );
}
