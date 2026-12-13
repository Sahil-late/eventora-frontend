import { useMemo, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Ticket,
  Trash2,
  Users,
  X,
} from "lucide-react";
import {
  EVENT_CATEGORIES,
  EVENTS_DATA,
  type EventCategory,
} from "../home/eventsData";

interface ManagedEvent {
  id: string;
  code: string;
  name: string;
  category: EventCategory;
  venue: string;
  dateTime: string;
  ticketPrice: number;
  totalSeats: number;
}

interface EventFormValues {
  code: string;
  name: string;
  category: EventCategory | "";
  venue: string;
  dateTime: string;
  ticketPrice: string;
  totalSeats: string;
}

interface EventStoreState {
  events: ManagedEvent[];
  storageWarning: string;
}

const STORAGE_KEY = "eventora.demo.events.v1";

const SAMPLE_EVENTS: ManagedEvent[] = EVENTS_DATA.map((event, index) => ({
  id: event.id,
  code: `EVT${String(index + 1).padStart(3, "0")}`,
  name: event.title,
  category: event.category,
  venue: event.location,
  dateTime: `${event.dateIso}T19:00`,
  ticketPrice: event.price,
  totalSeats: 100,
}));

const EMPTY_FORM: EventFormValues = {
  code: "",
  name: "",
  category: "",
  venue: "",
  dateTime: "",
  ticketPrice: "",
  totalSeats: "",
};

function isManagedEvent(value: unknown): value is ManagedEvent {
  if (!value || typeof value !== "object") return false;
  const event = value as Record<string, unknown>;

  return (
    typeof event.id === "string" &&
    typeof event.code === "string" &&
    typeof event.name === "string" &&
    typeof event.category === "string" &&
    EVENT_CATEGORIES.includes(event.category as EventCategory) &&
    typeof event.venue === "string" &&
    typeof event.dateTime === "string" &&
    typeof event.ticketPrice === "number" &&
    Number.isFinite(event.ticketPrice) &&
    typeof event.totalSeats === "number" &&
    Number.isInteger(event.totalSeats)
  );
}

function loadSavedEvents(): EventStoreState {
  try {
    const savedEvents = window.localStorage.getItem(STORAGE_KEY);
    if (!savedEvents) return { events: SAMPLE_EVENTS, storageWarning: "" };

    const parsed: unknown = JSON.parse(savedEvents);
    if (!Array.isArray(parsed) || !parsed.every(isManagedEvent)) {
      throw new Error("Saved event data has an unexpected format.");
    }

    return { events: parsed, storageWarning: "" };
  } catch {
    return {
      events: SAMPLE_EVENTS,
      storageWarning:
        "Saved demo events could not be loaded. The sample events are shown instead.",
    };
  }
}

function formatDateTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function Events() {
  const [store, setStore] = useState(loadSavedEvents);
  const [form, setForm] = useState<EventFormValues>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState("");
  const [codeError, setCodeError] = useState("");
  const { events, storageWarning } = store;

  const visibleEvents = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return events;
    return events.filter((event) =>
      [event.code, event.name, event.category, event.venue].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
  }, [events, search]);

  const persistEvents = (nextEvents: ManagedEvent[]) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEvents));
      setStore({ events: nextEvents, storageWarning: "" });
    } catch {
      setStore({
        events: nextEvents,
        storageWarning:
          "Changes are active for this session, but browser storage could not save them.",
      });
    }
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setCodeError("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const code = form.code.trim().toUpperCase();
    const duplicateCode = events.some(
      (savedEvent) =>
        savedEvent.code.toLowerCase() === code.toLowerCase() &&
        savedEvent.id !== editingId,
    );

    if (duplicateCode) {
      setCodeError("An event with this code already exists.");
      return;
    }

    const nextEvent: ManagedEvent = {
      id:
        editingId ??
        `event-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      code,
      name: form.name.trim(),
      category: form.category as EventCategory,
      venue: form.venue.trim(),
      dateTime: form.dateTime,
      ticketPrice: Number(form.ticketPrice),
      totalSeats: Number(form.totalSeats),
    };

    const nextEvents = editingId
      ? events.map((savedEvent) =>
          savedEvent.id === editingId ? nextEvent : savedEvent,
        )
      : [nextEvent, ...events];

    persistEvents(nextEvents);
    setFeedback(
      editingId ? "Event updated successfully." : "Event created successfully.",
    );
    resetForm();
  };

  const handleEdit = (event: ManagedEvent) => {
    setEditingId(event.id);
    setForm({
      code: event.code,
      name: event.name,
      category: event.category,
      venue: event.venue,
      dateTime: event.dateTime,
      ticketPrice: String(event.ticketPrice),
      totalSeats: String(event.totalSeats),
    });
    setCodeError("");
    setFeedback("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (event: ManagedEvent) => {
    if (!window.confirm(`Delete "${event.name}"? This action cannot be undone.`)) {
      return;
    }

    persistEvents(events.filter((savedEvent) => savedEvent.id !== event.id));
    if (editingId === event.id) resetForm();
    setFeedback(`"${event.name}" was deleted.`);
  };

  const totalSeats = events.reduce((total, event) => total + event.totalSeats, 0);

  return (
    <main className="min-h-full bg-[#f7f6fc] px-4 py-6 sm:px-6 lg:px-8 lg:py-9">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-violet-700">
              <Sparkles size={13} />
              Event management
            </div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Manage your events
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Create an event, keep its details up to date, or remove it.
            </p>
          </div>
          <div className="flex gap-2 self-start sm:self-auto">
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
              <p className="text-[11px] font-semibold text-slate-500">Events</p>
              <p className="font-display text-lg font-extrabold text-slate-900">
                {events.length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
              <p className="text-[11px] font-semibold text-slate-500">Total seats</p>
              <p className="font-display text-lg font-extrabold text-slate-900">
                {totalSeats.toLocaleString()}
              </p>
            </div>
          </div>
        </header>

        {storageWarning && (
          <div
            role="status"
            className="mb-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-600" />
            <span>{storageWarning}</span>
          </div>
        )}

        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="grid lg:grid-cols-[minmax(0,1.55fr)_minmax(270px,0.8fr)]">
            <div className="p-5 sm:p-7 lg:p-8">
              <div className="mb-6">
                <h2 className="font-display text-xl font-extrabold tracking-tight text-slate-900">
                  {editingId ? "Update event" : "Add new event"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {editingId
                    ? "Make changes to your event details."
                    : "Create a new event for your audience."}
                </p>
              </div>

              {feedback && (
                <div
                  role="status"
                  className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-800"
                >
                  <Check size={16} className="shrink-0" />
                  {feedback}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold text-slate-700">
                      Event code <span className="text-rose-500">*</span>
                    </span>
                    <input
                      required
                      maxLength={24}
                      value={form.code}
                      onChange={(e) => {
                        setForm({ ...form, code: e.target.value });
                        setCodeError("");
                      }}
                      placeholder="e.g. EVT001"
                      aria-invalid={Boolean(codeError)}
                      aria-describedby={codeError ? "event-code-error" : undefined}
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                    />
                    {codeError && (
                      <span id="event-code-error" className="mt-1 block text-xs text-rose-600">
                        {codeError}
                      </span>
                    )}
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold text-slate-700">
                      Date &amp; time <span className="text-rose-500">*</span>
                    </span>
                    <span className="relative block">
                      <CalendarDays
                        size={16}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        required
                        type="datetime-local"
                        value={form.dateTime}
                        onChange={(e) => setForm({ ...form, dateTime: e.target.value })}
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-700 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                      />
                    </span>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold text-slate-700">
                      Event name <span className="text-rose-500">*</span>
                    </span>
                    <input
                      required
                      maxLength={80}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Music Festival"
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold text-slate-700">
                      Ticket price <span className="text-rose-500">*</span>
                    </span>
                    <span className="relative block">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                        $
                      </span>
                      <input
                        required
                        type="number"
                        min="0"
                        step="0.01"
                        value={form.ticketPrice}
                        onChange={(e) => setForm({ ...form, ticketPrice: e.target.value })}
                        placeholder="e.g. 75"
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-8 pr-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                      />
                    </span>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold text-slate-700">
                      Category <span className="text-rose-500">*</span>
                    </span>
                    <select
                      required
                      value={form.category}
                      onChange={(e) =>
                        setForm({ ...form, category: e.target.value as EventCategory | "" })
                      }
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-700 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                    >
                      <option value="" disabled>
                        Select category
                      </option>
                      {EVENT_CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold text-slate-700">
                      Total seats <span className="text-rose-500">*</span>
                    </span>
                    <input
                      required
                      type="number"
                      min="1"
                      step="1"
                      value={form.totalSeats}
                      onChange={(e) => setForm({ ...form, totalSeats: e.target.value })}
                      placeholder="e.g. 100"
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                    />
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-xs font-bold text-slate-700">
                      Venue <span className="text-rose-500">*</span>
                    </span>
                    <span className="relative block">
                      <MapPin
                        size={16}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        required
                        maxLength={100}
                        value={form.venue}
                        onChange={(e) => setForm({ ...form, venue: e.target.value })}
                        placeholder="e.g. Cape Town Stadium"
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                      />
                    </span>
                  </label>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-bold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700 active:scale-[0.98]"
                  >
                    {editingId ? <Check size={16} /> : <Plus size={17} />}
                    {editingId ? "Save Changes" : "Create Event"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setFeedback("");
                    }}
                    className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                  >
                    <X size={16} />
                    Cancel
                  </button>
                </div>
              </form>
            </div>

            <aside className="relative hidden min-h-[440px] overflow-hidden bg-gradient-to-br from-violet-50 via-[#f2edff] to-indigo-100 lg:flex lg:items-center lg:justify-center">
              <div className="absolute -right-14 -top-16 h-64 w-64 rounded-full bg-white/70" />
              <div className="absolute -bottom-20 -left-12 h-60 w-60 rounded-full bg-violet-200/40" />
              <div className="absolute right-8 top-16 h-3 w-3 rounded-full bg-violet-300" />
              <div className="absolute bottom-24 left-12 h-2.5 w-2.5 rounded-full bg-indigo-300" />
              <div className="relative flex h-60 w-60 -rotate-6 items-center justify-center rounded-[3rem] bg-violet-200/70 shadow-inner shadow-violet-300/30">
                <div className="animate-float-slow relative flex h-40 w-40 flex-col overflow-hidden rounded-[1.65rem] border-[7px] border-white bg-white shadow-xl shadow-violet-300/40">
                  <div className="flex h-11 items-center justify-center gap-2 bg-violet-600">
                    <span className="h-5 w-2 rounded-full bg-violet-300" />
                    <span className="h-5 w-2 rounded-full bg-violet-300" />
                  </div>
                  <div className="grid flex-1 grid-cols-4 gap-1.5 p-3">
                    {Array.from({ length: 12 }, (_, index) => (
                      <span
                        key={index}
                        className={`rounded-md ${index === 5 || index === 9 ? "bg-violet-400" : "bg-violet-100"}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="animate-float-delayed absolute -bottom-2 -right-2 flex h-14 w-14 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg shadow-violet-500/40">
                  <Plus size={30} strokeWidth={2.5} />
                </div>
              </div>
              <div className="absolute bottom-8 left-0 right-0 text-center">
                <p className="font-display text-base font-extrabold text-slate-800">
                  Make room for something great
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Your next event starts with the details.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-xl font-extrabold tracking-tight text-slate-900">
                Your events
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Edit event details or remove events you no longer need.
              </p>
            </div>
            <label className="flex h-10 w-full items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 shadow-sm focus-within:border-violet-400 sm:w-64">
              <Search size={16} className="shrink-0 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events..."
                aria-label="Search events"
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </label>
          </div>

          {visibleEvents.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {visibleEvents.map((event) => (
                <article
                  key={event.id}
                  className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:border-violet-200 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="inline-flex rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-violet-700">
                        {event.category}
                      </span>
                      <h3 className="mt-2 truncate font-display text-base font-extrabold text-slate-900">
                        {event.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-slate-400">
                        {event.code}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <button
                        type="button"
                        onClick={() => handleEdit(event)}
                        aria-label={`Edit ${event.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-violet-50 hover:text-violet-700"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(event)}
                        aria-label={`Delete ${event.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                    <p className="flex items-center gap-2">
                      <Clock3 size={14} className="shrink-0 text-slate-400" />
                      {formatDateTime(event.dateTime)}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin size={14} className="shrink-0 text-slate-400" />
                      <span className="truncate">{event.venue}</span>
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="flex items-center gap-1.5">
                        <Users size={14} className="text-slate-400" />
                        {event.totalSeats.toLocaleString()} seats
                      </span>
                      <span className="flex items-center gap-1.5 font-bold text-slate-800">
                        <Ticket size={14} className="text-violet-500" />$
                        {event.ticketPrice.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
              <CalendarDays size={28} className="mx-auto text-violet-300" />
              <h3 className="mt-3 font-display text-base font-bold text-slate-800">
                {search ? "No matching events" : "No events yet"}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {search
                  ? "Try a different search term."
                  : "Add your first event using the form above."}
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
