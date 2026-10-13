import SiteLogo from "@/components/common/SiteLogo";
import { whatsappChatUrl } from "@/data/socialPills";

const brandStats = [
  {
    value: "98%",
    title: "Client Satisfaction",
    text: "Guests who would recommend TRIPL again.",
  },
  {
    value: "800+",
    title: "Travellers Served",
    text: "Custom and curated trips across the island.",
  },
  {
    value: "120+",
    title: "Journeys Designed",
    text: "Coast, hills, wildlife, and cultural routes.",
  },
  {
    value: "15+",
    title: "Years of Service",
    text: "Local planners who know every season.",
  },
];

export default function BrandSplit() {
  return (
    <div className="section-brand-split">
      <div className="tf-container">
        <div className="brand-split">
          <div
            className="brand-split__panel brand-split__panel--media"
            style={{
              backgroundImage:
                "url(/images/tripl/brand-split-adventure.webp)",
            }}
          >
            <div className="brand-split__brands">
              <SiteLogo className="brand-split__logo" />
              <span className="brand-split__x" aria-hidden="true">
                ×
              </span>
              <img
                className="brand-split__marvel"
                src="/images/tripl/marvel-logo.webp"
                alt="The Marvel Sri Lanka Adventures & Expeditions"
                width={160}
                height={64}
              />
            </div>
          </div>
          <div className="brand-split__panel brand-split__panel--lime">
            <div className="brand-split__content">
              <div className="brand-split__copy">
                <p className="brand-split__eyebrow">What our clients say</p>
                <h2 className="brand-split__title">
                  <span className="title-gradient-accent">Awesome</span>{" "}
                  Reviews
                </h2>
                <p className="brand-split__text">
                  Real journeys, honest notes — from first jeep ride to the last
                  train through tea country. Travellers share what worked, what
                  surprised them, and why they would book with us again.
                </p>
              </div>

              <ul className="brand-split__stats">
                {brandStats.map((stat) => (
                  <li className="brand-split__stat" key={stat.title}>
                    <span className="brand-split__stat-value">{stat.value}</span>
                    <h4 className="brand-split__stat-title">{stat.title}</h4>
                    <p className="brand-split__stat-text">{stat.text}</p>
                  </li>
                ))}
              </ul>

              <div className="brand-split__cta">
                <a
                  href={whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tf-btn style-2 btn-switch-text animate-hover-btn brand-split__btn"
                >
                  <span>
                    <span className="btn-double-text" data-text="Join us Now!">
                      Join us Now!
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
