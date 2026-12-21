import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { tripsForTab } from "@/data/trips";
import { Ico } from "./icons";
import TripCard from "./TripCard";

const TABS = [
  { id: "only", label: "Only Tripl experiences" },
  { id: "new", label: "New trips" },
  { id: "popular", label: "Popular trips" },
] as const;

export default function TripsSection() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("only");
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const trips = tripsForTab(tab);

  function sync() {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setCanPrev(track.scrollLeft >= 4);
    setCanNext(track.scrollLeft <= max - 4 && max >= 4);
  }

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollLeft = 0;
    sync();
    const onScroll = () => sync();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", sync);
    };
  }, [tab]);

  function step(dir: number) {
    const track = trackRef.current;
    const first = track?.querySelector<HTMLElement>(".card");
    const wd = first ? first.getBoundingClientRect().width + 20 : 300;
    track?.scrollBy({ left: dir * wd * 2, behavior: "smooth" });
  }

  return (
    <div className="tripl-clean section-most-popular tf-spacing-1">
      <section className="trips" id="trips" aria-label="Itineraries">
        <div className="container tf-container">
          <div className="heading-section mb_28">
            <h3>Journeys Travellers Are Booking</h3>
          </div>
          <div className="trips__head">
            <div className="tabs" role="tablist" aria-label="Itinerary categories">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  className="tab"
                  type="button"
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={tab === t.id}
                  aria-controls="trips-track"
                  tabIndex={tab === t.id ? 0 : -1}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <Link className="btn btn--ghost btn--sm" to="/experiences">
              Explore experiences
            </Link>
          </div>
          <div className="carousel">
            <div
              className="carousel__track"
              id="trips-track"
              role="tabpanel"
              aria-labelledby={`tab-${tab}`}
              tabIndex={0}
              ref={trackRef}
            >
              {trips.map((trip) => (
                <TripCard key={trip.slug} trip={trip} />
              ))}
            </div>
            <button
              className="carousel__btn carousel__btn--prev"
              type="button"
              aria-label="Previous trips"
              hidden={!canPrev}
              onClick={() => step(-1)}
            >
              {Ico.arrow}
            </button>
            <button
              className="carousel__btn carousel__btn--next"
              type="button"
              aria-label="Next trips"
              hidden={!canNext}
              onClick={() => step(1)}
            >
              {Ico.arrow}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
