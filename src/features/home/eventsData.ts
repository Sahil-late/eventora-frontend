export type EventCategory =
  | "Concert"
  | "Conference"
  | "Sports"
  | "Theatre"
  | "Other";

export interface EventFilterState {
  categories: EventCategory[];
  fromDate: string;
  toDate: string;
  minPrice: number;
  maxPrice: number;
}

export const DEFAULT_FILTERS: EventFilterState = {
  categories: [],
  fromDate: "",
  toDate: "",
  minPrice: 0,
  maxPrice: 500,
};

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  location: string;
  dateDisplay: string;
  dateIso: string;
  price: number;
  image: string;
}

export const EVENT_CATEGORIES: EventCategory[] = [
  "Concert",
  "Conference",
  "Sports",
  "Theatre",
  "Other",
];

export const EVENTS_DATA: EventItem[] = [
  {
    id: "evt-1",
    title: "The Weekend Vibes",
    category: "Concert",
    location: "Cape Town Stadium",
    dateDisplay: "Sat, Apr 26, 2025 • 7:00 PM",
    dateIso: "2025-04-26",
    price: 75,
    image: "/events/concert.jpg",
  },
  {
    id: "evt-2",
    title: "Tech Innovators Summit",
    category: "Conference",
    location: "CTICC, Cape Town",
    dateDisplay: "Thu, May 15, 2025 • 9:00 AM",
    dateIso: "2025-05-15",
    price: 120,
    image: "/events/conference.jpg",
  },
  {
    id: "evt-3",
    title: "Premier League Live",
    category: "Sports",
    location: "FNB Stadium",
    dateDisplay: "Sat, May 24, 2025 • 5:00 PM",
    dateIso: "2025-05-24",
    price: 90,
    image: "/events/sports.jpg",
  },
  {
    id: "evt-4",
    title: "Midnight Phantom Gala",
    category: "Theatre",
    location: "Artscape Opera House",
    dateDisplay: "Fri, Jun 06, 2025 • 7:30 PM",
    dateIso: "2025-06-06",
    price: 65,
    image: "/events/theatre.jpg",
  },
  {
    id: "evt-5",
    title: "Twilight Makers Market",
    category: "Other",
    location: "Kirstenbosch Gardens",
    dateDisplay: "Sun, Jun 15, 2025 • 4:00 PM",
    dateIso: "2025-06-15",
    price: 35,
    image: "/events/festival.jpg",
  },
  {
    id: "evt-6",
    title: "Electric Pulse Tour",
    category: "Concert",
    location: "GrandWest Arena",
    dateDisplay: "Sat, Jul 12, 2025 • 8:00 PM",
    dateIso: "2025-07-12",
    price: 145,
    image: "/events/concert.jpg",
  },
];
