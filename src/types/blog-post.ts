export type BlogPost = {
  id: string | number;
  title: string;
  imgSrc?: string;
  category?: string;
  date: string;
  author: string;
  excerpt?: string;
  /** Short line under the title area on booking cards (replaces “POST BY”). */
  subtitle?: string;
  /** Trip length shown on booking-style cards, e.g. "12 Days". */
  days?: number;
  /** Optional key that maps to a full story body on the blog detail page. */
  storyKey?: "culturalTour" | "wildlifeSafari" | "hillCountry";
  /** When set, the post uses /tours/:tourSlug instead of /single-post-1/:id. */
  tourSlug?: string;
};
