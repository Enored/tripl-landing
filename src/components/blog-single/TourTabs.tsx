import { useState } from "react";
import type { BlogStory } from "@/data/culturalTourStory";
import type { BlogPost } from "@/types/blog-post";
import Comment from "@/components/blog-single/Comment";
import RelatedBlogs from "@/components/blog-single/RelatedBlogs";
import Map from "@/components/contact/Map";

const TABS = [
  { id: "information", label: "Information" },
  { id: "tour-plan", label: "Tour Plan" },
  { id: "location", label: "Location" },
  { id: "gallery", label: "Gallery" },
  { id: "reviews", label: "Reviews" },
  { id: "additional", label: "Additional Info" },
  { id: "similar", label: "Similar Tours" },
] as const;

type TabId = (typeof TABS)[number]["id"];

type Props = {
  blog: BlogPost;
  story: BlogStory | null;
};

const priceIncludes = [
  "Private vehicle & English-speaking driver-guide",
  "Handpicked hotels and lodges",
  "Breakfast daily",
  "Park entry & jeep safaris where listed",
  "Airport meet & greet on arrival",
  "Bottled water in the vehicle",
];

const priceExcludes = [
  "International flights",
  "Visa arrangements",
  "Lunch & dinner unless noted",
  "Personal expenses & tips",
  "Travel insurance",
  "Optional activities not in the itinerary",
];

const additionalPrices = [
  { label: "First child (0-12yrs):", value: "$100" },
  { label: "Second child (0-12yrs):", value: "$80" },
  { label: "Third child (0-12yrs):", value: "Free" },
];

export default function TourTabs({ blog, story }: Props) {
  const [active, setActive] = useState<TabId>("information");

  const destination =
    blog.category?.replace(/\s+/g, " ").trim() || "Sri Lanka";
  const daysLabel = blog.days ? `${blog.days} Days` : "Custom";

  const galleryImages = [
    blog.imgSrc,
    story?.heroImg,
    story?.midImg,
    ...(story?.blocks.map((b) => b.imgSrc).filter(Boolean) ?? []),
  ].filter((src, index, arr): src is string => Boolean(src) && arr.indexOf(src) === index);

  return (
    <div className="tour-tabs">
      <nav className="tour-tabs__nav" aria-label="Tour sections">
        <ul className="tour-tabs__list">
          {TABS.map((tab) => (
            <li key={tab.id}>
              <button
                type="button"
                className={`tour-tabs__btn${active === tab.id ? " is-active" : ""}`}
                onClick={() => setActive(tab.id)}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="tour-tabs__panel">
        {active === "information" ? (
          <div className="tour-tabs__section">
            {story ? (
              <>
                {story.intro.map((paragraph, index) => (
                  <p className="mb_20" key={`intro-${index}`}>
                    {paragraph}
                  </p>
                ))}
                {story.quote ? (
                  <div className="quote text-center mb_28">
                    <span className="divider mx-auto" />
                    <p className="h4 mb_16">“{story.quote.text}”</p>
                    <span className="text-title text_secodary-color fw-7">
                      {story.quote.author}
                    </span>
                  </div>
                ) : null}
              </>
            ) : (
              <p className="mb_28">
                {blog.excerpt ||
                  `${blog.title} is a TRIPL journey shaped around local pace, clear routes and honest recommendations.`}
              </p>
            )}

            <h4 className="tour-includes__heading">What's included</h4>
            <div className="tour-includes">
              <div className="tour-includes__row tour-includes__row--split">
                <span className="tour-includes__label">Destination</span>
                <div className="tour-includes__main">
                  <p>{destination}</p>
                  <button
                    type="button"
                    className="tour-includes__link"
                    onClick={() => setActive("location")}
                  >
                    Discover {destination} <span aria-hidden="true">&gt;</span>
                  </button>
                </div>
              </div>

              <div className="tour-includes__row">
                <span className="tour-includes__label">Departure Location</span>
                <div className="tour-includes__main">
                  <p>Bandaranaike International Airport, Colombo, Sri Lanka</p>
                </div>
              </div>

              <div className="tour-includes__row">
                <span className="tour-includes__label">Return Location</span>
                <div className="tour-includes__main">
                  <p>Bandaranaike International Airport, Colombo, Sri Lanka</p>
                </div>
              </div>

              <div className="tour-includes__row tour-includes__row--split">
                <span className="tour-includes__label">
                  Tour Start Date &amp; Time
                </span>
                <div className="tour-includes__main">
                  <p>Flexible — planned around your arrival ({daysLabel})</p>
                  <a href="/contact" className="tour-includes__link">
                    View other Times <span aria-hidden="true">&gt;</span>
                  </a>
                </div>
              </div>

              <div className="tour-includes__row">
                <span className="tour-includes__label">
                  Additional Information
                </span>
                <div className="tour-includes__main">
                  <p>
                    <strong>Families:</strong> Up to 5 members are allowed
                  </p>
                  <p>
                    <strong>Baggage:</strong> Up to one baggage per person
                    allowed
                  </p>
                </div>
              </div>

              <div className="tour-includes__row tour-includes__row--top">
                <span className="tour-includes__label">Price includes</span>
                <div className="tour-includes__main">
                  <ul className="tour-includes__grid is-yes">
                    {priceIncludes.map((item) => (
                      <li key={item}>
                        <span className="tour-includes__icon" aria-hidden="true">
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="tour-includes__row tour-includes__row--top">
                <span className="tour-includes__label">Price does not include</span>
                <div className="tour-includes__main">
                  <ul className="tour-includes__grid is-no">
                    {priceExcludes.map((item) => (
                      <li key={item}>
                        <span className="tour-includes__icon" aria-hidden="true">
                          ✕
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="tour-includes__row">
                <span className="tour-includes__label">Additional Prices</span>
                <div className="tour-includes__main">
                  <ul className="tour-includes__prices">
                    {additionalPrices.map((row) => (
                      <li key={row.label}>
                        <strong>{row.label}</strong> {row.value}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {active === "tour-plan" ? (
          <div className="tour-tabs__section">
            {story?.blocks?.length ? (
              <ol className="tour-plan">
                {story.blocks.map((block, index) => (
                  <li className="tour-plan__day" key={`${block.title}-${index}`}>
                    <span className="tour-plan__badge">Day {index + 1}</span>
                    <h5 className="tour-plan__title">{block.title}</h5>
                    {block.paragraphs.slice(0, 2).map((paragraph, pIndex) => (
                      <p key={`${block.title}-p-${pIndex}`}>{paragraph}</p>
                    ))}
                    {block.note ? (
                      <p className="tour-plan__note">
                        <strong>Good to know:</strong> {block.note}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ol>
            ) : (
              <p>
                A day-by-day plan for {blog.title} will be tailored after you
                share dates and pace with a TRIPL trip designer.
              </p>
            )}
          </div>
        ) : null}

        {active === "location" ? (
          <div className="tour-tabs__section">
            <h5 className="title mb_16">Where This Journey Unfolds</h5>
            <p className="mb_20">
              Routes are centred on Sri Lanka with private transfers between
              stays. Exact overnight points depend on your dates and the parks
              or towns in season.
            </p>
            <div className="tour-tabs__map">
              <Map />
            </div>
          </div>
        ) : null}

        {active === "gallery" ? (
          <div className="tour-tabs__section">
            {galleryImages.length ? (
              <div className="tour-gallery">
                {galleryImages.map((src) => (
                  <div className="tour-gallery__item" key={src}>
                    <img
                      src={src}
                      alt={blog.title}
                      width={400}
                      height={280}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <p>Gallery images for this journey are being curated.</p>
            )}
          </div>
        ) : null}

        {active === "reviews" ? (
          <div className="tour-tabs__section tour-tabs__reviews">
            <h5 className="title mb_20">Traveller Reviews</h5>
            <Comment />
          </div>
        ) : null}

        {active === "additional" ? (
          <div className="tour-tabs__section">
            <h5 className="title mb_16">
              {story?.closingTitle || "More About This Tour"}
            </h5>
            {story ? (
              story.closing.map((paragraph, index) => (
                <p className="mb_16" key={`close-${index}`}>
                  {paragraph}
                </p>
              ))
            ) : (
              <p>
                {blog.title} can be reshaped around your dates, group size and
                interests. Share what matters most and we will refine hotels,
                pacing and activities before you confirm.
              </p>
            )}
            <h5 className="title mb_12 mt_28">Practical Notes</h5>
            <p className="mb_8">
              Pack for warm days and cooler evenings in the hills. Neutral
              colours help on safari. Temples require covered shoulders and
              knees — shoes off at shrines.
            </p>
            <p>
              A TRIPL trip designer confirms park openings, hotel availability
              and transfer times before you book.
            </p>
          </div>
        ) : null}

        {active === "similar" ? (
          <div className="tour-tabs__section tour-tabs__similar">
            <RelatedBlogs />
          </div>
        ) : null}
      </div>
    </div>
  );
}
