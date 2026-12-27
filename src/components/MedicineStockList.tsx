import { useMemo, useState } from 'react';
import { Info, Search, X } from 'lucide-react';
import { storeConfig, type StockStatus } from '@/storeConfig';

type ViewMode = 'retail' | 'hospital';
type StatusFilter = 'all' | StockStatus;

const STATUS_STYLES: Record<StockStatus, string> = {
  'In Stock': 'text-emerald-800',
  'Low Stock': 'text-amber-800',
  'Out of Stock': 'text-rose-800',
};

const formatInr = (amount: number) =>
  `₹${amount.toFixed(2)}`;

export function MedicineStockList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('retail');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const counts = useMemo(() => {
    const all = storeConfig.medicines.length;
    const inStock = storeConfig.medicines.filter((m) => m.status === 'In Stock').length;
    const lowStock = storeConfig.medicines.filter((m) => m.status === 'Low Stock').length;
    const outOfStock = storeConfig.medicines.filter((m) => m.status === 'Out of Stock').length;
    return { all, inStock, lowStock, outOfStock };
  }, []);

  const filteredMedicines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return storeConfig.medicines.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.medicineName.toLowerCase().includes(q) ||
        item.brandName.toLowerCase().includes(q) ||
        item.genericName.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, statusFilter]);

  const statusTabs: { value: StatusFilter; label: string; count: number }[] = [
    { value: 'all', label: 'All', count: counts.all },
    { value: 'In Stock', label: 'In Stock', count: counts.inStock },
    { value: 'Low Stock', label: 'Low Stock', count: counts.lowStock },
    { value: 'Out of Stock', label: 'Out of Stock', count: counts.outOfStock },
  ];

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
  };

  return (
    <section
      id="stock-list"
      className="no-print rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      {/* Section Header & View Toggle */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-teal-800">
            Weekly Public Inventory Disclosure
          </p>
          <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Weekly Medicine Stock List
          </h2>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-600 sm:text-sm">
            <Info className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
            <span>{storeConfig.stockDisclaimer}</span>
          </p>
        </div>

        {/* Functional View Toggle: Retail Store vs Hospital Pharmacy */}
        <div
          role="group"
          aria-label="Stock table view mode"
          className="inline-flex w-full rounded-lg bg-slate-100 p-1 sm:w-auto"
        >
          <button
            type="button"
            onClick={() => setViewMode('retail')}
            aria-pressed={viewMode === 'retail'}
            className={`min-h-[40px] flex-1 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap sm:flex-initial focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
              viewMode === 'retail'
                ? 'bg-white text-teal-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Retail Store View
          </button>
          <button
            type="button"
            onClick={() => setViewMode('hospital')}
            aria-pressed={viewMode === 'hospital'}
            className={`min-h-[40px] flex-1 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap sm:flex-initial focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
              viewMode === 'hospital'
                ? 'bg-white text-teal-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Hospital Pharmacy View
          </button>
        </div>
      </div>

      {/* Search & Status Filters Toolbar */}
      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search medicine name, brand, or generic..."
            aria-label="Search medicine name, brand, generic name, or manufacturer"
            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
              className="absolute top-1/2 right-1 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter by availability status"
          className="flex items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0"
        >
          {statusTabs.map((tab) => {
            const active = statusFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setStatusFilter(tab.value)}
                aria-pressed={active}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                  active
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                {tab.label}{' '}
                <span
                  className={`ml-1 tabular-nums ${
                    active ? 'text-teal-100' : 'text-slate-500'
                  }`}
                >
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <p>
          Showing{' '}
          <span className="font-semibold text-slate-800 tabular-nums">
            {filteredMedicines.length}
          </span>{' '}
          of{' '}
          <span className="font-semibold text-slate-800 tabular-nums">
            {counts.all}
          </span>{' '}
          listed medicines
          {viewMode === 'hospital' && (
            <span> · PTR = Price to Retailer · PTC = Price to Consumer (MRP)</span>
          )}
        </p>
        {(searchQuery || statusFilter !== 'all') && (
          <button
            type="button"
            onClick={resetFilters}
            className="font-semibold text-teal-800 underline underline-offset-2 hover:text-teal-900"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Empty State */}
      {filteredMedicines.length === 0 ? (
        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-12 text-center">
          <p className="text-sm font-semibold text-slate-800">
            No matching medicines found
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Try searching by generic molecule, brand name, or clear your filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          {/* Mobile List Layout (< md) */}
          <div className="mt-4 divide-y divide-slate-200 border-t border-b border-slate-200 md:hidden">
            {filteredMedicines.map((item) => (
              <article key={item.id} className="py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {viewMode === 'retail' ? item.medicineName : item.brandName}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {viewMode === 'retail' ? (
                        <>
                          <span className="font-medium text-slate-800">
                            {item.brandName}
                          </span>
                          <span aria-hidden="true"> · </span>
                          <span>{item.genericName}</span>
                        </>
                      ) : (
                        <>
                          <span>{item.genericName}</span>
                        </>
                      )}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-xs font-semibold whitespace-nowrap ${STATUS_STYLES[item.status]}`}
                  >
                    {item.status}
                  </span>
                </div>

                {viewMode === 'retail' ? (
                  <p className="mt-1.5 text-xs text-slate-500">
                    {item.manufacturer} · {item.packSize}
                  </p>
                ) : (
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                    <span>{item.manufacturer}</span>
                    <div className="flex items-center gap-3 font-mono tabular-nums">
                      <span>
                        PTR <strong className="text-slate-900">{formatInr(item.ptr)}</strong>
                      </span>
                      <span className="text-slate-300" aria-hidden="true">|</span>
                      <span>
                        PTC <strong className="text-slate-900">{formatInr(item.ptc)}</strong>
                      </span>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Desktop & Tablet Data Table (>= md) */}
          <div className="mt-4 hidden overflow-x-auto border-t border-b border-slate-200 md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                {viewMode === 'retail' ? (
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                    <th scope="col" className="px-4 py-3">Medicine Name</th>
                    <th scope="col" className="px-4 py-3">Brand / Generic</th>
                    <th scope="col" className="px-4 py-3">Pack Size</th>
                    <th scope="col" className="px-4 py-3 text-right">Availability Status</th>
                  </tr>
                ) : (
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                    <th scope="col" className="px-4 py-3">Manufacturer</th>
                    <th scope="col" className="px-4 py-3">Brand Name</th>
                    <th scope="col" className="px-4 py-3">Generic Name</th>
                    <th scope="col" className="px-4 py-3 text-right">PTR</th>
                    <th scope="col" className="px-4 py-3 text-right">PTC</th>
                    <th scope="col" className="px-4 py-3 text-right">Stock Status</th>
                  </tr>
                )}
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMedicines.map((item) =>
                  viewMode === 'retail' ? (
                    <tr
                      key={item.id}
                      className="transition-colors duration-100 hover:bg-slate-50/70"
                    >
                      <td className="px-4 py-3.5 font-semibold text-slate-900">
                        {item.medicineName}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="font-medium text-slate-800">
                          {item.brandName}
                        </span>
                        <span className="mx-1.5 text-slate-300" aria-hidden="true">
                          /
                        </span>
                        <span className="text-slate-600">{item.genericName}</span>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                        {item.packSize}
                      </td>
                      <td
                        className={`px-4 py-3.5 text-right text-xs font-semibold whitespace-nowrap ${STATUS_STYLES[item.status]}`}
                      >
                        {item.status}
                      </td>
                    </tr>
                  ) : (
                    <tr
                      key={item.id}
                      className="transition-colors duration-100 hover:bg-slate-50/70"
                    >
                      <td className="px-4 py-3.5 text-slate-700">
                        {item.manufacturer}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-slate-900 whitespace-nowrap">
                        {item.brandName}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">
                        {item.genericName}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-xs font-medium text-slate-800 tabular-nums whitespace-nowrap">
                        {formatInr(item.ptr)}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                        {formatInr(item.ptc)}
                      </td>
                      <td
                        className={`px-4 py-3.5 text-right text-xs font-semibold whitespace-nowrap ${STATUS_STYLES[item.status]}`}
                      >
                        {item.status}
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Subtle footer note */}
      <p className="mt-4 text-xs text-slate-500">
        Last updated on {storeConfig.lastUpdatedDate}. {storeConfig.stockDisclaimer}
      </p>
    </section>
  );
}
