import { useState } from "react";
import { Calendar, ChevronDown, ChevronUp, X } from "lucide-react";
import {
  EVENT_CATEGORIES,
  type EventCategory,
  type EventFilterState,
} from "../features/home/eventsData";

interface SidebarProps {
  filters: EventFilterState;
  onChange: (next: EventFilterState) => void;
  onApply: () => void;
  onClear: () => void;
  onCloseMobile?: () => void;
}

const PRICE_MIN = 0;
const PRICE_MAX = 500;
const PRICE_STEP = 5;

export default function Sidebar({
  filters,
  onChange,
  onApply,
  onClear,
  onCloseMobile,
}: SidebarProps) {
  const [categoryOpen, setCategoryOpen] = useState(true);

  const toggleCategory = (category: EventCategory) => {
    const exists = filters.categories.includes(category);
    const categories = exists
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onChange({ ...filters, categories });
  };

  const handleMinPriceChange = (value: number) => {
    const clamped = Math.min(value, filters.maxPrice - PRICE_STEP);
    onChange({ ...filters, minPrice: Math.max(PRICE_MIN, clamped) });
  };

  const handleMaxPriceChange = (value: number) => {
    const clamped = Math.max(value, filters.minPrice + PRICE_STEP);
    onChange({ ...filters, maxPrice: Math.min(PRICE_MAX, clamped) });
  };

  const leftPercent = (filters.minPrice / PRICE_MAX) * 100;
  const rightPercent = 100 - (filters.maxPrice / PRICE_MAX) * 100;

  return (
    <aside className="flex h-full flex-col justify-between bg-white p-5 sm:p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold tracking-tight text-slate-900">
            Filter Events
          </h2>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close filters"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 lg:hidden"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Category Accordion */}
        <div>
          <button
            type="button"
            onClick={() => setCategoryOpen((prev) => !prev)}
            aria-expanded={categoryOpen}
            className="flex w-full items-center justify-between py-1 text-left text-sm font-bold text-slate-800"
          >
            <span>Category</span>
            {categoryOpen ? (
              <ChevronUp size={16} className="text-slate-400" />
            ) : (
              <ChevronDown size={16} className="text-slate-400" />
            )}
          </button>

          {categoryOpen && (
            <div className="mt-3 space-y-2.5">
              {EVENT_CATEGORIES.map((category) => {
                const checked = filters.categories.includes(category);
                return (
                  <label
                    key={category}
                    className="group flex cursor-pointer items-center gap-2.5 text-sm text-slate-600 select-none hover:text-slate-900"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCategory(category)}
                      className="h-4 w-4 rounded border-slate-300 accent-violet-600 transition"
                    />
                    <span className={checked ? "font-semibold text-violet-700" : ""}>
                      {category}
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>

        {/* Date Range */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-slate-800">Date Range</h3>

          <label className="relative flex h-10 items-center rounded-xl border border-slate-200 bg-white px-3 transition focus-within:border-violet-500 focus-within:ring-3 focus-within:ring-violet-100">
            <Calendar size={15} className="mr-2.5 shrink-0 text-slate-400" />
            <input
              type={filters.fromDate ? "date" : "text"}
              placeholder="From Date"
              aria-label="From Date"
              value={filters.fromDate}
              onFocus={(e) => {
                e.currentTarget.type = "date";
              }}
              onBlur={(e) => {
                if (!e.currentTarget.value) {
                  e.currentTarget.type = "text";
                }
              }}
              onChange={(e) => onChange({ ...filters, fromDate: e.target.value })}
              className="w-full bg-transparent text-xs font-medium text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>

          <label className="relative flex h-10 items-center rounded-xl border border-slate-200 bg-white px-3 transition focus-within:border-violet-500 focus-within:ring-3 focus-within:ring-violet-100">
            <Calendar size={15} className="mr-2.5 shrink-0 text-slate-400" />
            <input
              type={filters.toDate ? "date" : "text"}
              placeholder="To Date"
              aria-label="To Date"
              value={filters.toDate}
              onFocus={(e) => {
                e.currentTarget.type = "date";
              }}
              onBlur={(e) => {
                if (!e.currentTarget.value) {
                  e.currentTarget.type = "text";
                }
              }}
              onChange={(e) => onChange({ ...filters, toDate: e.target.value })}
              className="w-full bg-transparent text-xs font-medium text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>
        </div>

        {/* Price Range */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-800">Price Range</h3>

          <div className="relative flex h-5 items-center">
            {/* Track */}
            <div className="h-1.5 w-full rounded-full bg-slate-200" />
            {/* Active Range Fill */}
            <div
              className="absolute h-1.5 rounded-full bg-violet-600"
              style={{
                left: `${leftPercent}%`,
                right: `${rightPercent}%`,
              }}
            />
            <input
              type="range"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={PRICE_STEP}
              value={filters.minPrice}
              aria-label="Minimum price"
              onChange={(e) => handleMinPriceChange(Number(e.target.value))}
              className="price-range-thumb pointer-events-none absolute inset-0 w-full appearance-none bg-transparent"
            />
            <input
              type="range"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={PRICE_STEP}
              value={filters.maxPrice}
              aria-label="Maximum price"
              onChange={(e) => handleMaxPriceChange(Number(e.target.value))}
              className="price-range-thumb pointer-events-none absolute inset-0 w-full appearance-none bg-transparent"
            />
          </div>

          <div className="flex justify-end text-xs font-semibold text-slate-600">
            ${filters.minPrice} – ${filters.maxPrice}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 grid grid-cols-2 gap-2.5 pt-4">
        <button
          type="button"
          onClick={onApply}
          className="h-10 rounded-xl bg-violet-600 px-3 text-xs font-semibold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700 active:scale-[0.98]"
        >
          Apply Filters
        </button>
        <button
          type="button"
          onClick={onClear}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-[0.98]"
        >
          Clear All
        </button>
      </div>
    </aside>
  );
}
