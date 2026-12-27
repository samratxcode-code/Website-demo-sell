import { useEffect, useMemo, useState } from 'react';
import { storeConfig } from '@/storeConfig';
import { StoreHeader } from './components/StoreHeader';
import { StoreOverview } from './components/StoreOverview';
import { StorefrontQuickActions } from './components/StorefrontQuickActions';
import { MedicineStockList } from './components/MedicineStockList';
import { DrugLicenseCard } from './components/DrugLicenseCard';
import { PharmacistCard } from './components/PharmacistCard';
import { ColdChainAndChecklist } from './components/ColdChainAndChecklist';
import { HelplineCard } from './components/HelplineCard';
import { StoreFooter } from './components/StoreFooter';
import { LicenseModal } from './components/LicenseModal';
import { PosterPage } from './components/PosterPage';

function getIsPosterMode(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('poster') === 'true';
}

function getCleanPublicUrl(): string {
  const override = storeConfig.publicUrlOverride.trim();
  if (override) return override;
  if (typeof window === 'undefined') return 'https://example.in';

  const url = new URL(window.location.href);
  url.searchParams.delete('poster');
  url.hash = '';
  const query = url.searchParams.toString();
  const path = url.pathname === '/' ? '' : url.pathname;
  return `${url.origin}${path}${query ? `?${query}` : ''}`;
}

export default function App() {
  const [licenseModalOpen, setLicenseModalOpen] = useState(false);

  const isPosterMode = useMemo(() => getIsPosterMode(), []);
  const publicPortalUrl = useMemo(() => getCleanPublicUrl(), []);

  useEffect(() => {
    document.title = isPosterMode
      ? `Counter QR Poster — ${storeConfig.store.exactName}`
      : `${storeConfig.store.exactName} — ${storeConfig.portalTitle}`;
  }, [isPosterMode]);

  if (isPosterMode) {
    return <PosterPage portalUrl={publicPortalUrl} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <StoreHeader />

      <main className="flex-1 pb-8">
        <StoreOverview />

        <div className="mx-auto mt-5 flex max-w-4xl flex-col gap-6 px-4 sm:mt-6 sm:px-6">
          <StorefrontQuickActions />

          <MedicineStockList />

          <section aria-labelledby="credentials-heading" className="flex flex-col gap-3">
            <h2
              id="credentials-heading"
              className="font-display text-[17px] font-bold text-slate-900 sm:text-lg"
            >
              License &amp; Pharmacist Credentials
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <PharmacistCard />
              <DrugLicenseCard onOpenPreview={() => setLicenseModalOpen(true)} />
            </div>

            <ColdChainAndChecklist />
          </section>

          <HelplineCard />
        </div>
      </main>

      <StoreFooter />

      <LicenseModal
        open={licenseModalOpen}
        onClose={() => setLicenseModalOpen(false)}
      />
    </div>
  );
}
