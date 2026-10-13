export type SocialPill = {
  label: string;
  icon: string;
  href: string;
};

/** Tripl Voyage WhatsApp chat link for CTA buttons. */
export const whatsappChatUrl = "https://wa.me/message/MUG4DTMLBEQUI1";

const SOCIAL_HREFS: Record<string, string> = {
  Facebook: "https://www.facebook.com/triplvoyage/",
  Instagram: "https://www.instagram.com/triplvoyage/",
};

const socialPillBases: Omit<SocialPill, "href">[] = [
  { label: "Facebook", icon: "icon-FacebookLogo" },
  { label: "Twitter", icon: "icon-XLogo" },
  { label: "Instagram", icon: "icon-InstagramLogo" },
  { label: "Pinterest", icon: "icon-PinterestLogo" },
  { label: "Share", icon: "icon-PaperPlaneTilt" },
  { label: "X", icon: "icon-TwitterLogo" },
];

/** Repeated so the row overflows and can be swiped on all breakpoints. */
const REPEAT = 5;

export const socialPills: SocialPill[] = Array.from(
  { length: socialPillBases.length * REPEAT },
  (_, index) => {
    const base = socialPillBases[index % socialPillBases.length];
    return {
      ...base,
      href: SOCIAL_HREFS[base.label] ?? "#",
    };
  }
);
