import { useState } from "react";
import { CalendarDays, MapPin, Ticket, X } from "lucide-react";

interface Booking {
  id: string;
  title: string;
  category: string;
  location: string;
  date: string;
  time: string;
  seats: number;
  price: number;
  image: string;
  status: "Confirmed";
}

const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "EVT-001",
    title: "The Weekend Vibes",
    category: "Concert",
    location: "Cape Town Stadium",
    date: "Sat, Apr 26, 2025",
    time: "7:00 PM",
    seats: 2,
    price: 150,
    image: "/events/concert.jpg",
    status: "Confirmed",
  },
  {
    id: "EVT-002",
    title: "Tech Innovators Summit",
    category: "Conference",
    location: "CTICC, Cape Town",
    date: "Thu, May 15, 2025",
    time: "9:00 AM",
    seats: 1,
    price: 120,
    image: "/events/conference.jpg",
    status: "Confirmed",
  },
  {
    id: "EVT-004",
    title: "Midnight Phantom Gala",
    category: "Theatre",
    location: "Artscape Opera House",
    date: "Fri, Jun 06, 2025",
    time: "7:30 PM",
    seats: 2,
    price: 130,
    image: "/events/theatre.jpg",
    status: "Confirmed",
  },
];

export default function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const cancelBooking = (id: string) => {
    setBookings((current) => current.filter((booking) => booking.id !== id));
    setCancellingId(null);
  };

  return (
    <section className="min-h-full w-full bg-[#f6f4ff] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-6">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            My Bookings
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View and manage your upcoming event bookings
          </p>
        </div>

        {bookings.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {bookings.map((booking) => (
              <article
                key={booking.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm sm:flex-row"
              >
                <div className="h-44 w-full shrink-0 overflow-hidden bg-slate-100 sm:h-auto sm:w-44">
                  <img
                    src={booking.image}
                    alt={booking.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-xs font-bold uppercase tracking-wide text-violet-600">
                        {booking.category}
                      </span>
                      <h2 className="font-display mt-1 text-lg font-bold text-slate-900">
                        {booking.title}
                      </h2>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                      {booking.status}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={15} className="shrink-0 text-slate-400" />
                      <span>
                        {booking.date} · {booking.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={15} className="shrink-0 text-slate-400" />
                      <span className="truncate">{booking.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Ticket size={15} className="shrink-0 text-slate-400" />
                      <span>
                        {booking.seats} {booking.seats === 1 ? "ticket" : "tickets"} · ${booking.price}
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <span className="text-xs font-semibold text-slate-400">
                      Booking #{booking.id}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCancellingId(booking.id)}
                      className="rounded-xl border border-red-200 px-3.5 py-2 text-xs font-bold text-red-600 transition hover:border-red-300 hover:bg-red-50 active:scale-[0.98]"
                    >
                      Cancel Booking
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/80 px-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-100 text-violet-600">
              <Ticket size={22} />
            </div>
            <h2 className="font-display mt-4 text-lg font-bold text-slate-800">
              No bookings yet
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your cancelled or upcoming bookings will appear here.
            </p>
          </div>
        )}
      </div>

      {cancellingId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cancel-booking-title"
        >
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="cancel-booking-title"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Cancel booking?
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  This action cannot be undone.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCancellingId(null)}
                aria-label="Close cancellation dialog"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={17} />
              </button>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setCancellingId(null)}
                className="h-10 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
              >
                Keep Booking
              </button>
              <button
                type="button"
                onClick={() => cancelBooking(cancellingId)}
                className="h-10 rounded-xl bg-red-600 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

