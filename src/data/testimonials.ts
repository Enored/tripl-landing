export type Testimonial = {
  id: number;
  avatar: string;
  title: string;
  rating: number;
  excerpt: string;
  href?: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    avatar: "/images/avatar/avatar-1.jpg",
    title: "Great Trip!",
    rating: 5,
    excerpt:
      "Our Yala safari and hill-country train felt seamless from the first briefing. Guides knew every viewpoint and never rushed the moments that mattered...",
  },
  {
    id: 2,
    avatar: "/images/avatar/avatar-2.jpg",
    title: "Memorable Experience",
    rating: 5,
    excerpt:
      "TRIPL shaped a custom route around Sigiriya, Kandy, and Mirissa that matched our pace. Every stay felt intentional, not just a booking on a map...",
  },
  {
    id: 3,
    avatar: "/images/avatar/avatar-3.jpg",
    title: "Simply Travelicious!",
    rating: 5,
    excerpt:
      "From hoppers in Colombo to tea bungalows above Nuwara Eliya, the food stops alone were worth the journey. Clear briefings and warm hosts throughout...",
  },
  {
    id: 4,
    avatar: "/images/avatar/avatar-4.jpg",
    title: "Effortless Planning",
    rating: 5,
    excerpt:
      "We wanted wildlife and coast without the logistics headache. Transfers, jeeps, and hotel picks all lined up — we just showed up and explored...",
  },
  {
    id: 5,
    avatar: "/images/avatar/main-avatar.jpg",
    title: "Beyond Expectations",
    rating: 5,
    excerpt:
      "The Cultural Triangle days were paced perfectly, with time for temples and quiet viewpoints. Our host always had a Plan B when weather shifted...",
  },
  {
    id: 6,
    avatar: "/images/avatar/avatar-1.jpg",
    title: "True Island Magic",
    rating: 5,
    excerpt:
      "Sunrise at Nine Arch Bridge, stilts at dusk, and a private cookery session — small touches that made the trip feel personal rather than packaged...",
  },
  {
    id: 7,
    avatar: "/images/avatar/avatar-2.jpg",
    title: "Would Book Again",
    rating: 5,
    excerpt:
      "Responsive support before and during the trip. When our flight landed late, the driver was still waiting with a smile and a cold ginger beer...",
  },
  {
    id: 8,
    avatar: "/images/avatar/avatar-3.jpg",
    title: "Family-Friendly",
    rating: 5,
    excerpt:
      "Kids loved the elephant transit stop and gentle beach days. Adults loved that every transfer and activity had been thought through in advance...",
  },
];
