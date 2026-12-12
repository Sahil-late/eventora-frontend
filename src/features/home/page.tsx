import { useMemo, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  MapPin,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import Sidebar from "../../components/sidebar";
import {
  DEFAULT_FILTERS,
  EVENTS_DATA,
  type EventFilterState,
  type EventItem,
} from "./eventsData";

export default function Home() {
  const [draftFilters, setDraftFilters] =
    useState<EventFilterState>(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] =
    useState<EventFilterState>(DEFAULT_FILTERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [bookedEvent, setBookedEvent] = useState<EventItem | null>(null);

  const activeFilterCount = useMemo(() => {
    let count = appliedFilters.categories.length;
    if (appliedFilters.fromDate) count += 1;
    if (appliedFilters.toDate) count += 1;
    if (appliedFilters.minPrice > 0 || appliedFilters.maxPrice < 500) count += 1;
    return count;
  }, [appliedFilters]);

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return EVENTS_DATA.filter((event) => {
      if (
        appliedFilters.categories.length > 0 &&
        !appliedFilters.categories.includes(event.category)
      ) {
        return false;
      }

      if (appliedFilters.fromDate && event.dateIso < appliedFilters.fromDate) {
        return false;
      }

      if (appliedFilters.toDate && event.dateIso > appliedFilters.toDate) {
        return false;
      }

      if (
        event.price < appliedFilters.minPrice ||
        event.price > appliedFilters.maxPrice
      ) {
        return false;
      }

      if (query) {
        const matchesQuery =
          event.title.toLowerCase().includes(query) ||
          event.location.toLowerCase().includes(query) ||
          event.category.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      return true;
    });
  }, [appliedFilters, searchQuery]);

  const handleApplyFilters = () => {
    setAppliedFilters(draftFilters);
    setMobileFilterOpen(false);
  };

  const handleClearFilters = () => {
    setDraftFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    setSearchQuery("");
    setMobileFilterOpen(false);
  };

  return (
    <div className="flex min-h-full w-full flex-col bg-[#f5f4fb] lg:flex-row">
      {/* Desktop Left Sidebar */}
      <div className="hidden w-[270px] shrink-0 border-r border-slate-200/80 bg-white xl:w-[290px] lg:block">
        <Sidebar
          filters={draftFilters}
          onChange={setDraftFilters}
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
        />
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative z-10 h-full w-full max-w-[310px] overflow-y-auto bg-white shadow-2xl">
            <Sidebar
              filters={draftFilters}
              onChange={setDraftFilters}
              onApply={handleApplyFilters}
              onClear={handleClearFilters}
              onCloseMobile={() => setMobileFilterOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main Events Section */}
      <section className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="mx-auto max-w-[1200px]">
          {/* Header Row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                All Events
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Discover amazing events near you
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Mobile Filter Trigger */}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-violet-300 hover:text-violet-700 lg:hidden"
              >
                <SlidersHorizontal size={15} />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-600 px-1.5 text-[10px] font-bold text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Search Input */}
              <div className="flex h-11 w-full items-center rounded-xl border border-slate-200 bg-white px-3.5 shadow-xs transition focus-within:border-violet-500 focus-within:ring-3 focus-within:ring-violet-100 sm:w-64 lg:w-72">
                <Search size={16} className="mr-2.5 shrink-0 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search events..."
                  aria-label="Search events"
                  className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>
          </div>

          {/* Booking Confirmation Banner */}
          {bookedEvent && (
            <div
              role="status"
              className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 size={18} className="shrink-0 text-emerald-600" />
                <span>
                  Selected{" "}
                  <strong className="font-semibold">{bookedEvent.title}</strong>{" "}
                  (${bookedEvent.price}) — ready to connect checkout.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setBookedEvent(null)}
                className="text-xs font-semibold text-emerald-700 hover:underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredEvents.map((event) => (
                <article
                  key={event.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-200/40"
                >
                  {/* Event Cover Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-0">
                    {/* Overlapping Category Pill */}
                    <span className="relative z-10 -mt-3.5 w-fit rounded-full bg-violet-500 px-3.5 py-1 text-xs font-semibold text-white shadow-md shadow-violet-500/30">
                      {event.category}
                    </span>

                    <h2 className="font-display mt-3 text-lg font-bold tracking-tight text-slate-900">
                      {event.title}
                    </h2>

                    <div className="mt-2.5 space-y-1.5 text-xs text-slate-500 sm:text-[13px]">
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="shrink-0 text-slate-400" />
                        <span className="truncate">{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="shrink-0 text-slate-400" />
                        <span className="truncate">{event.dateDisplay}</span>
                      </div>
                    </div>

                    {/* Price + CTA */}
                    <div className="mt-5 flex items-center justify-between gap-3 pt-1">
                      <span className="font-display text-xl font-extrabold text-slate-900">
                        ${event.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => setBookedEvent(event)}
                        className="rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700 active:scale-[0.98] sm:text-sm"
                      >
                        Book Tickets
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/80 px-6 py-14 text-center">
              <p className="font-display text-lg font-bold text-slate-800">
                No events match your filters
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing your category, date, price, or search filters.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-4 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-700"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
