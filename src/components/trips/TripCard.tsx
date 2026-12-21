import { Link } from "react-router-dom";
import {
  money,
  sceneSrc,
  tripHref,
  tripScene,
  type Trip,
} from "@/data/trips";
import { Ico } from "./icons";

export default function TripCard({ trip }: { trip: Trip }) {
  return (
    <article className={`card${trip.dark ? " card--dark" : ""}`}>
      <div className="card__in">
        <div className="media card__media">
          <img src={sceneSrc(tripScene(trip))} alt="" loading="lazy" />
          <p className="card__overlay">{trip.cardTitle}</p>
        </div>
        <div className="card__body">
          {trip.rating ? (
            <p className="rating">
              {Ico.star}
              <b>{trip.rating}</b> <span>({trip.reviewCount})</span>
            </p>
          ) : (
            <p className="rating">Private · your own Travel Buddy</p>
          )}
          <h3 className="card__name">
            <Link to={tripHref(trip.slug)}>{trip.title}</Link>
          </h3>
          <p className="dur">
            {Ico.clock}
            {trip.duration} days
            {trip.nights ? ` · ${trip.nights} nights` : ""}
          </p>
          {trip.badge ? (
            <p className="card__badge">
              {Ico.medal}
              {trip.badge}
            </p>
          ) : null}
          <p className="price">
            <span>{trip.private ? trip.priceLabel || "Package price" : "From"}</span>{" "}
            {trip.was ? <s>{money(trip.was)}</s> : null}{" "}
            <strong>{money(trip.from)}</strong>
          </p>
          <p className="meta">
            <span>{trip.code}</span>
            <span>{trip.private ? "Dates to suit you" : ""}</span>
          </p>
        </div>
      </div>
    </article>
  );
}
