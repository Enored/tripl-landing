export type Testimonial = {
  id: number;
  avatar: string;
  name?: string;
  title: string;
  rating: number;
  excerpt: string;
  href?: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    avatar: "/images/testimonials/daneesha-ranasinghe.jpg",
    name: "Daneesha Ranasinghe",
    title: "Great Experience!",
    rating: 5,
    excerpt:
      "Had such a great experience with these guys! Super friendly team and you can tell they really know what they’re doing. Everything was well handled, and we had a really good time. Definitely looking forward to the next adventure with them! ❤️",
  },
  {
    id: 2,
    avatar: "/images/testimonials/helani-rajapaksha.jpg",
    name: "Helani Rajapaksha",
    title: "Such a Fun Adventure!",
    rating: 5,
    excerpt:
      "Really enjoyed the experience! The team was friendly, helpful, and knew their stuff. Great service and such a fun adventure overall. Would definitely recommend them and looking forward to joining them again! 🙌⛰️",
  },
  {
    id: 3,
    avatar: "/images/testimonials/dileepa-lakshan.jpg",
    name: "Dileepa Lakshan",
    title: "Memories to Remember!",
    rating: 5,
    excerpt:
      "Had an amazing time with TRIPL! Everything was well organised, and the team made the whole experience so enjoyable. Loved the vibe, the people, and all the little moments along the way. Can't wait for the next trip!",
  },
  {
    id: 4,
    avatar: "/images/testimonials/lakshara-imasha.jpg",
    name: "Lakshara Imasha",
    title: "An Adventure Worth Taking!",
    rating: 5,
    excerpt:
      "Such a lovely experience from start to finish! The team was super friendly and made everything feel easy and stress-free. Had an incredible time and came back with some amazing memories. Definitely looking forward to exploring more places with TRIPL! ✨",
  },
  // {
  //   id: 5,
  //   avatar: "/images/avatar/main-avatar.jpg",
  //   title: "Beyond Expectations",
  //   rating: 5,
  //   excerpt:
  //     "The Cultural Triangle days were paced perfectly, with time for temples and quiet viewpoints. Our host always had a Plan B when weather shifted...",
  // },
  // {
  //   id: 6,
  //   avatar: "/images/avatar/avatar-1.jpg",
  //   title: "True Island Magic",
  //   rating: 5,
  //   excerpt:
  //     "Sunrise at Nine Arch Bridge, stilts at dusk, and a private cookery session — small touches that made the trip feel personal rather than packaged...",
  // },
  // {
  //   id: 7,
  //   avatar: "/images/avatar/avatar-2.jpg",
  //   title: "Would Book Again",
  //   rating: 5,
  //   excerpt:
  //     "Responsive support before and during the trip. When our flight landed late, the driver was still waiting with a smile and a cold ginger beer...",
  // },
  // {
  //   id: 8,
  //   avatar: "/images/avatar/avatar-3.jpg",
  //   title: "Family-Friendly",
  //   rating: 5,
  //   excerpt:
  //     "Kids loved the elephant transit stop and gentle beach days. Adults loved that every transfer and activity had been thought through in advance...",
  // },
];
