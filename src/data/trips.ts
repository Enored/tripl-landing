import catalog from "./trips-catalog.json";
import { media } from "./media";

export type Experience = [string, string, boolean];
export type ItineraryDay = [
  string,
  string,
  string,
  string,
  Experience[]?,
  string?,
];

export type KnowItem = [string, string[]];
export type PriceRow = [string, string];
export type BuddyItem = [string, string, string];
export type ExtraItem = [string, string, string];
export type DistRow = [string, string, string, string, string];

export type PriceTier = {
  name: string;
  price: number;
  note: string;
  inc: string[];
};

export type Trip = {
  slug: string;
  tabs: string;
  code: string;
  title: string;
  cardTitle: string;
  private?: boolean;
  dark?: boolean;
  badge?: string;
  country: string;
  region: string;
  rating: number | null;
  reviewCount: number;
  duration: number;
  nights: number;
  from: number;
  was?: number;
  start: string;
  end: string;
  group: string;
  minAge: number | null;
  style: string;
  theme: string;
  physical: number | null;
  photos: number;
  headline: string;
  intro: string;
  more: string;
  why: string[];
  buddy?: { title: string; lead: string; items: BuddyItem[] };
  itinerary: ItineraryDay[];
  included: {
    accommodation: string[];
    transport: string[];
    services?: string[];
    destinations: string[];
    activities?: string[];
    meals?: string[];
  };
  notIncluded: string[];
  optional: string[];
  know: KnowItem[];
  pricing: {
    label: string;
    note: string;
    advance: string;
    cancel: PriceRow[];
    tiers?: PriceTier[];
  };
  contact: {
    whatsapp: string;
    wa: string;
    email: string;
    site: string;
    social: string;
  };
  give?: string;
  tier?: string;
  stays?: string;
  priceLabel?: string;
  scene?: string;
  extras?: {
    title: string;
    lead: string;
    items: ExtraItem[];
    note: string;
  };
  distance?: {
    title: string;
    lead: string;
    rows: DistRow[];
    total: [string, string, string, string];
    note: string;
  };
};

const data = catalog as unknown as {
  TRIPS: Record<string, Trip>;
  ORDER: string[];
};

export const TRIPS = data.TRIPS;
export const TRIP_ORDER = data.ORDER;

export function getTrip(slug: string | undefined): Trip | undefined {
  if (!slug) return undefined;
  return TRIPS[slug];
}

export function tripHref(slug: string): string {
  return `/tours/${slug}`;
}

export function money(n: number): string {
  return "USD $" + n.toLocaleString("en-US");
}

export const SCENE_PHOTOS: Record<string, string> = {
  sigiriya: media.sigiriya,
  kandy: media.kandy.city,
  ninearch: media.landscape.guardian,
  tea: media.ella.town,
  beach: media.mirissa.beach,
  safari: media.landscape.tripadvisor,
};

const GALLERIES: Record<string, string[]> = {
  sigiriya: ["sigiriya", "tea", "ninearch", "beach"],
  kandy: ["kandy", "safari", "tea", "beach"],
  ninearch: ["ninearch", "tea", "beach", "safari"],
  tea: ["tea", "kandy", "ninearch", "beach"],
  beach: ["beach", "ninearch", "kandy", "sigiriya"],
};

export function tripScene(trip: Trip): string {
  return trip.scene || "tea";
}

export function sceneSrc(name: string): string {
  return SCENE_PHOTOS[name] || `/tripl-clean/scenes/${name}.svg`;
}

export function tripGallery(trip: Trip): string[] {
  return GALLERIES[tripScene(trip)] || GALLERIES.tea;
}

export function tripsForTab(tab: string): Trip[] {
  return TRIP_ORDER.map((slug) => TRIPS[slug]).filter((t) =>
    (" " + t.tabs + " ").includes(" " + tab + " ")
  );
}
