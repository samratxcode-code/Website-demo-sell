import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Pill, Search, X } from 'lucide-react';
import { storeConfig, type StockStatus } from '@/storeConfig';

type StatusFilter = 'all' | StockStatus;

const INITIAL_VISIBLE_COUNT = 5;

const STATUS_PILL_STYLES: Record<StockStatus, string> = {
  'In Stock': 'bg-[#dcfce7] text-[#15803d]',
  'Low Stock': 'bg-[#fef3c7] text-[#b45309]',
  'Out of Stock': 'bg-slate-100 text-slate-600',
};

export function MedicineStockList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [expanded, setExpanded] = useState(false);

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
        item.genericName.toLowerCase().includes(q) ||
        item.brandName.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, statusFilter]);

  const isDefaultUnfiltered = statusFilter === 'all' && !searchQuery.trim();
  const canToggleExpand = isDefaultUnfiltered && filteredMedicines.length > INITIAL_VISIBLE_COUNT;
  const visibleMedicines =
    canToggleExpand && !expanded
      ? filteredMedicines.slice(0, INITIAL_VISIBLE_COUNT)
      : filteredMedicines;

  const filterChips: { value: StatusFilter; label: string }[] = [
    { value: 'all', label: `All (${counts.all})` },
    { value: 'In Stock', label: `In Stock (${counts.inStock})` },
    { value: 'Low Stock', label: `Low Stock (${counts.lowStock})` },
    { value: 'Out of Stock', label: `Out of Stock (${counts.outOfStock})` },
  ];

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
  };

  return (
    <section id="stock-list" className="flex flex-col gap-3">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-[17px] font-bold text-slate-900 sm:text-lg">
            Weekly Medicine Stock List
          </h2>
          <p className="text-xs text-slate-500">
            {storeConfig.stockDisclaimer}
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#047857]/20 bg-[#047857]/10 px-3 py-1 text-xs font-bold text-[#047857] tabular-nums">
          {filteredMedicines.length} {filteredMedicines.length === 1 ? 'Item' : 'Items'}
        </span>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search medicine, generic, or brand (e.g. Paracetamol, Dolo)..."
          aria-label="Search medicine name, generic name, or brand"
          className="min-h-[42px] w-full rounded-[10px] border border-slate-200 bg-white py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#047857] focus:ring-1 focus:ring-[#047857] focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
            className="absolute top-1/2 right-1.5 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Status Filter Pills */}
      <div
        role="group"
        aria-label="Filter medicines by availability status"
        className="flex items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:pb-0"
      >
        {filterChips.map((chip) => {
          const active = statusFilter === chip.value;
          return (
            <button
              key={chip.value}
              type="button"
              onClick={() => setStatusFilter(chip.value)}
              aria-pressed={active}
              className={`min-h-[34px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857] ${
                active
                  ? 'bg-[#047857] text-white'
                  : 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      {/* Empty State or Uniform Medicine List */}
      {filteredMedicines.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-10 text-center shadow-xs">
          <p className="text-sm font-bold text-slate-800">
            No matching medicines found
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Try searching by generic molecule, brand name, or clear your filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3.5 inline-flex min-h-[36px] items-center rounded-full bg-[#047857] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#064e3b]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
            {visibleMedicines.map((item) => (
              <li
                key={item.id}
                className="flex items-start justify-between gap-3 px-4 py-3 transition-colors hover:bg-slate-50/70 sm:items-center sm:px-5"
              >
                <div className="flex min-w-0 items-start gap-3 sm:items-center">
                  <span
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#047857]/8 text-[#047857] sm:mt-0"
                    aria-hidden="true"
                  >
                    <Pill className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] leading-snug font-bold text-slate-900 sm:text-[15px]">
                      {item.medicineName}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-slate-500">
                      <span className="font-semibold text-slate-700">{item.brandName}</span>
                      <span className="mx-1.5 text-slate-300" aria-hidden="true">•</span>
                      <span>{item.genericName}</span>
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold whitespace-nowrap ${STATUS_PILL_STYLES[item.status]}`}
                >
                  {item.status}
                </span>
              </li>
            ))}
          </ul>

          {canToggleExpand && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-[10px] border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#047857] shadow-xs transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
            >
              <span>
                {expanded
                  ? 'Show Fewer Medicines'
                  : `Show All ${filteredMedicines.length} Medicines`}
              </span>
              {expanded ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </>
      )}
    </section>
  );
}
