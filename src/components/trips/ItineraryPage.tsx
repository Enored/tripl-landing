import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  money,
  sceneSrc,
  TRIP_ORDER,
  TRIPS,
  tripGallery,
  tripScene,
  type Trip,
} from "@/data/trips";
import { AccItem, useAccordion } from "./Accordion";
import { Ico, namedIcon } from "./icons";
import TripCard from "./TripCard";

const KNOW_ICONS = ["flag", "doc", "key", "bed", "pin"];
const TONES = ["#E3EFFC", "#D6E7F9", "#EAF3FD", "#CDE1F6"];

export default function ItineraryPage({ trip }: { trip: Trip }) {
  const gallery = tripGallery(trip);
  const [g, setG] = useState(0);
  const [readMore, setReadMore] = useState(false);
  const [saved, setSaved] = useState(false);
  const [compare, setCompare] = useState(false);
  const [knowExpand, setKnowExpand] = useState(false);
  const [viewer, setViewer] = useState(false);
  const [done, setDone] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const photosDlg = useRef<HTMLDialogElement>(null);

  const dayIds = trip.itinerary.map((_, i) => `day-${i + 1}`);
  const daysAcc = useAccordion(dayIds);
  const knowIds = trip.know.map((_, i) => `know-${i}`);
  const knowAcc = useAccordion(knowIds, knowIds.slice(0, 1));
  const [optOpen, setOptOpen] = useState(false);

  const related = TRIP_ORDER.filter((s) => s !== trip.slug)
    .slice(0, 4)
    .map((s) => TRIPS[s]);

  function openBook() {
    setDone(false);
    dlg.current?.showModal();
  }
  function openPhotos() {
    setViewer(true);
    photosDlg.current?.showModal();
  }

  return (
    <div className="tripl-clean is-trip">
      <div className="container tf-container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>{trip.region}</li>
            <li>{trip.country}</li>
            <li aria-current="page">{trip.title}</li>
          </ol>
          <span className="crumbs__code">Trip code {trip.code}</span>
        </nav>

        <div className="tp">
          <h1 className="tp-title" tabIndex={-1}>
            {trip.title}
          </h1>

          <div className="tp-top">
            <section className="tp-gallery" aria-label="Trip photos">
              <div
                className="tp-gallery__main media media--soft"
                role="img"
                aria-label={`${trip.title} photo ${g + 1}`}
                style={{ ["--ph" as string]: TONES[g % TONES.length] }}
              >
                <img src={sceneSrc(gallery[g])} alt="" />
              </div>
              <div className="tp-gallery__thumbs">
                {[0, 1, 2].map((i) => (
                  <button
                    key={i}
                    type="button"
                    className="tp-thumb media media--soft"
                    aria-label={`Show photo ${i + 1}`}
                    aria-current={g === i ? true : undefined}
                    style={{ ["--ph" as string]: TONES[i] }}
                    onClick={() => setG(i)}
                  >
                    <img src={sceneSrc(gallery[i])} alt="" />
                  </button>
                ))}
                <button
                  type="button"
                  className="tp-thumb tp-thumb--all media media--soft"
                  style={{ ["--ph" as string]: TONES[3] }}
                  onClick={openPhotos}
                >
                  <img src={sceneSrc(gallery[3])} alt="" />
                  <span>All photos ({trip.photos})</span>
                </button>
              </div>
            </section>

            <aside className="tp-card" aria-label="Trip summary">
              <div className="tp-card__top">
                <p className="tp-rate">
                  {Ico.route}
                  <b>{trip.tier || "Private tour"}</b>
                </p>
                <button
                  className="tp-save"
                  type="button"
                  aria-pressed={saved}
                  aria-label="Save this trip"
                  onClick={() => setSaved((v) => !v)}
                >
                  {Ico.heart}
                </button>
              </div>
              <dl className="tp-facts">
                <Stat k="Start" v={trip.start} />
                <Stat k="End" v={trip.end} />
                <Stat
                  k="Duration"
                  v={`${trip.duration} days, ${trip.nights} nights`}
                />
                <Stat k="Travel party" v={trip.group} />
                <Stat k="Style" v={trip.style} />
                <Stat k="Stays" v={trip.stays || ""} />
              </dl>
              <button
                className="tlink"
                type="button"
                onClick={() =>
                  document.getElementById("overview")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
              >
                Trip overview {Ico.chevron}
              </button>
              <div className="tp-price">
                <span>{trip.priceLabel || "Package price"}</span>{" "}
                <strong>{money(trip.from)}</strong>
              </div>
              <button
                className="btn btn--lime btn--block"
                type="button"
                onClick={openBook}
              >
                Enquire about this tour
              </button>
              <a
                className="btn btn--ghost btn--block"
                href={`https://wa.me/${trip.contact.wa}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {trip.contact.whatsapp}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <button
                className="tp-compare"
                type="button"
                aria-pressed={compare}
                onClick={() => setCompare((v) => !v)}
              >
                <span aria-hidden="true">+</span>{" "}
                {compare ? "Added to compare" : "Add to compare"}
              </button>
            </aside>

            <div className="tp-intro" id="overview">
              <h2>{trip.headline}</h2>
              <p>{trip.intro}</p>
              {readMore ? <p>{trip.more}</p> : null}
              <button
                className="tlink"
                type="button"
                aria-expanded={readMore}
                onClick={() => setReadMore((v) => !v)}
              >
                {readMore ? "Read less" : "Read more"} {Ico.chevron}
              </button>
            </div>
          </div>

          <section className="tp-sec tp-why" aria-labelledby="why-h">
            <h2 id="why-h">
              Why you’ll
              <br />
              love this trip
            </h2>
            <ul>
              {trip.why.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>

          {trip.buddy ? (
            <section className="tp-sec" id="buddy" aria-labelledby="buddy-h">
              <h2 id="buddy-h">{trip.buddy.title}</h2>
              <p className="tp-buddy__lead">{trip.buddy.lead}</p>
              <ul className="tp-buddy">
                {trip.buddy.items.map((x) => (
                  <li key={x[1]}>
                    <span className="tp-buddy__ic">{namedIcon(x[0])}</span>
                    <h3>{x[1]}</h3>
                    <p>{x[2]}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="tp-sec" id="itinerary" aria-labelledby="it-h">
            <h2 id="it-h">Itinerary</h2>
            <div className="tp-it">
              <div className="tp-it__side">
                <div
                  className="tp-map media media--soft"
                  role="img"
                  aria-label={`Route map for ${trip.title}`}
                >
                  <img src={sceneSrc(tripScene(trip))} alt="" />
                </div>
                <p className="tp-note">
                  {Ico.info}
                  <span>
                    Optional items depend on how everyone feels. Your Travel
                    Buddy will check with you each day and adjust the plan so
                    that the journey always stays relaxed.
                  </span>
                </p>
              </div>
              <div className="tp-it__days">
                <div className="tp-it__bar">
                  <button
                    className="btn btn--ghost btn--sm"
                    type="button"
                    aria-pressed={daysAcc.allOpen}
                    onClick={() => daysAcc.setAll(!daysAcc.allOpen)}
                  >
                    <span>{daysAcc.allOpen ? "Hide all" : "Show all"}</span>
                  </button>
                </div>
                {trip.itinerary.map((d, i) => {
                  const id = `day-${i + 1}`;
                  const exps = d[4];
                  return (
                    <AccItem
                      key={id}
                      id={id}
                      open={daysAcc.open.has(id)}
                      onToggle={() => daysAcc.toggle(id)}
                      title={
                        <>
                          <span className="acc__day">Day {i + 1} - </span>
                          <strong>{d[0]}</strong>
                        </>
                      }
                    >
                      {d[3] ? (
                        <p className="acc__route">
                          {Ico.route} {d[3]}
                        </p>
                      ) : null}
                      <p>{d[1]}</p>
                      {exps?.length ? (
                        <ul className="acc__exp">
                          {exps.map((x) => (
                            <li key={x[0]}>
                              <div className="acc__exp-h">
                                <strong>{x[0]}</strong>
                                {x[2] ? <span className="opt">Optional</span> : null}
                              </div>
                              <span>{x[1]}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {d[5] ? (
                        <p className="acc__note">
                          {Ico.info}
                          <span>
                            <strong>Adventure note:</strong> {d[5]}
                          </span>
                        </p>
                      ) : null}
                      {d[2] ? (
                        <p className="acc__stay">
                          {Ico.bed} {d[2]}
                        </p>
                      ) : null}
                    </AccItem>
                  );
                })}
              </div>
            </div>
          </section>

          {trip.distance ? (
            <section className="tp-sec" id="distance" aria-labelledby="ds-h">
              <h2 id="ds-h">{trip.distance.title}</h2>
              <p className="tp-buddy__lead">{trip.distance.lead}</p>
              <div
                className="tp-scroll"
                tabIndex={0}
                role="region"
                aria-label="Distance and travel time table"
              >
                <table className="tp-dist">
                  <thead>
                    <tr>
                      <th scope="col">Day</th>
                      <th scope="col">Route</th>
                      <th scope="col">Distance</th>
                      <th scope="col">Driving time</th>
                      <th scope="col">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trip.distance.rows.map((r) => (
                      <tr key={r[0] + r[1]}>
                        <th scope="row">{r[0]}</th>
                        <td>{r[1]}</td>
                        <td>{r[2]}</td>
                        <td>{r[3]}</td>
                        <td>{r[4]}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th scope="row" colSpan={2}>
                        {trip.distance.total[0]}
                      </th>
                      <td>{trip.distance.total[1]}</td>
                      <td>{trip.distance.total[2]}</td>
                      <td>{trip.distance.total[3]}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <p className="tp-fine">{trip.distance.note}</p>
            </section>
          ) : null}

          {trip.extras ? (
            <section className="tp-sec" id="extras" aria-labelledby="ex-h">
              <h2 id="ex-h">{trip.extras.title}</h2>
              <p className="tp-buddy__lead">{trip.extras.lead}</p>
              <ul className="tp-extras">
                {trip.extras.items.map((i) => (
                  <li key={i[0]}>
                    <h3>{i[0]}</h3>
                    <p>{i[1]}</p>
                    <span className="opt">{i[2]}</span>
                  </li>
                ))}
              </ul>
              <p className="tp-fine">{trip.extras.note}</p>
            </section>
          ) : null}

          <section className="tp-sec" id="included" aria-labelledby="inc-h">
            <div className="tp-incl">
              <h2 id="inc-h">What’s included</h2>
              <div className="tp-incl__grid">
                <div>
                  <h3>
                    {Ico.check} Included
                  </h3>
                  <ul>
                    {trip.included.accommodation.concat(
                      trip.included.transport,
                      trip.included.services || []
                    ).map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <h3>
                    {Ico.pin} Destinations
                  </h3>
                  <p className="tp-country">{trip.country}</p>
                  <ul>
                    {trip.included.destinations.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>
                    {Ico.close} Not included
                  </h3>
                  <ul>
                    {trip.notIncluded.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <p className="tp-fine">
                    Only the items listed under “Included” are covered.
                    Everything else is not included.
                  </p>
                </div>
              </div>
              <AccItem
                id="optional"
                open={optOpen}
                onToggle={() => setOptOpen((v) => !v)}
                title={
                  <strong>
                    Optional experiences{" "}
                    <span className="pill">{trip.optional.length}</span>
                  </strong>
                }
              >
                <p>
                  Optional items depend on how everyone feels. Your Travel
                  Buddy checks with you each day. Optional activity fees are
                  not included in the package price.
                </p>
                <ul>
                  {trip.optional.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </AccItem>
            </div>
            {trip.give ? (
              <div className="tp-give" role="note">
                <div className="tp-give__ic media media--soft" aria-hidden="true">
                  <img src={sceneSrc("safari")} alt="" />
                </div>
                <p>{trip.give}</p>
              </div>
            ) : null}
          </section>

          <section
            className="tp-sec tp-sec--tint"
            id="know"
            aria-labelledby="know-h"
          >
            <div className="tp-sec__head">
              <h2 id="know-h">Before you book you should know</h2>
              <button
                className="btn btn--ghost btn--sm"
                type="button"
                aria-pressed={knowAcc.allOpen}
                onClick={() => knowAcc.setAll(!knowAcc.allOpen)}
              >
                <span>{knowAcc.allOpen ? "Hide all" : "Show all"}</span>
              </button>
            </div>
            <div className="tp-know">
              {(knowExpand ? trip.know : trip.know.slice(0, 3)).map((k, i) => {
                const id = `know-${i}`;
                return (
                  <AccItem
                    key={id}
                    id={id}
                    open={knowAcc.open.has(id)}
                    onToggle={() => knowAcc.toggle(id)}
                    title={
                      <>
                        {namedIcon(KNOW_ICONS[i % KNOW_ICONS.length])}
                        <span>{k[0]}</span>
                      </>
                    }
                  >
                    {k[1].map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </AccItem>
                );
              })}
            </div>
            {!knowExpand ? (
              <p className="center">
                <button
                  className="btn btn--ghost"
                  type="button"
                  onClick={() => {
                    setKnowExpand(true);
                    knowAcc.setAll(true);
                  }}
                >
                  Read Essential Trip Information
                </button>
              </p>
            ) : null}
          </section>

          <section className="tp-sec" id="dates" aria-labelledby="dp-h">
            <h2 id="dp-h">Package pricing</h2>
            <div
              className={`tp-pp${trip.pricing.tiers ? " tp-pp--tiers" : ""}`}
            >
              <div className="tp-pp__price">
                <p className="tp-pp__label">{trip.pricing.label}</p>
                {trip.pricing.tiers ? (
                  <>
                    <div className="tp-tiers">
                      {trip.pricing.tiers.map((x) => (
                        <div className="tp-tier" key={x.name}>
                          <h3>{x.name}</h3>
                          <p className="tp-pp__amt">{money(x.price)}</p>
                          <p className="tp-pp__note">{x.note}</p>
                          <ul>
                            {x.inc.map((i) => (
                              <li key={i}>
                                {Ico.check}
                                <span>{i}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <p>
                      {trip.duration} days · {trip.nights} nights · {trip.style}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="tp-pp__amt">{money(trip.from)}</p>
                    <p>
                      {trip.duration} days · {trip.nights} nights · {trip.style}
                    </p>
                    <p className="tp-pp__note">{trip.pricing.note}</p>
                  </>
                )}
                <p className="tp-pp__adv">
                  {Ico.tag}
                  <span>{trip.pricing.advance}</span>
                </p>
                <button
                  className="btn btn--lime btn--block"
                  type="button"
                  onClick={openBook}
                >
                  Enquire about this tour
                </button>
                <a
                  className="btn btn--ghost btn--block"
                  href={`https://wa.me/${trip.contact.wa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp {trip.contact.whatsapp}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <div className="tp-pp__cancel">
                <h3>Cancellation policy</h3>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Cancellation notice</th>
                      <th scope="col">Refund</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trip.pricing.cancel.map((r) => (
                      <tr key={r[0]}>
                        <th scope="row">{r[0]}</th>
                        <td>{r[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="tp-fine">
                  Tour dates are arranged with you. Contact: {trip.contact.email}{" "}
                  · {trip.contact.site} · Instagram & Facebook{" "}
                  {trip.contact.social}
                </p>
              </div>
            </div>
          </section>

          <section className="tp-sec" id="related" aria-labelledby="rel-h">
            <h2 id="rel-h">You might also like</h2>
            <div className="rel carousel-lite">
              {related.map((t) => (
                <TripCard key={t.slug} trip={t} />
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className="tp-sticky">
        <div>
          <span>{trip.priceLabel || "Package price"}</span>
          <strong>{money(trip.from)}</strong>
        </div>
        <button className="btn btn--lime" type="button" onClick={openBook}>
          Enquire
        </button>
      </div>

      <dialog ref={dlg} aria-labelledby="book-title">
        <div className="dlg">
          <button
            className="dlg__x"
            type="button"
            aria-label="Close"
            onClick={() => dlg.current?.close()}
          >
            {Ico.close}
          </button>
          {done ? (
            <>
              <h2>Enquiry received</h2>
              <p>
                This is a prototype form — nothing is sent. For a real enquiry,
                WhatsApp {trip.contact.whatsapp}.
              </p>
              <button
                className="btn btn--ghost"
                type="button"
                onClick={() => dlg.current?.close()}
              >
                Close
              </button>
            </>
          ) : (
            <>
              <h2 id="book-title">Enquire</h2>
              <p>
                {trip.title} · {money(trip.from)}
              </p>
              <form
                className="dlg"
                style={{ padding: 0 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  setDone(true);
                }}
              >
                <label>
                  Full name
                  <input name="who" autoComplete="name" required />
                </label>
                <label>
                  Email
                  <input type="email" name="email" autoComplete="email" required />
                </label>
                <label>
                  Travellers
                  <select name="pax" defaultValue="2">
                    {["1", "2", "3", "4", "5", "6"].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Message (optional)
                  <textarea name="msg" rows={3} />
                </label>
                <button className="btn btn--lime" type="submit">
                  Send enquiry
                </button>
                <p className="fine">
                  Prototype only – nothing is stored or charged.
                </p>
              </form>
            </>
          )}
        </div>
      </dialog>

      <dialog
        ref={photosDlg}
        className="pv"
        aria-labelledby="pv-h"
        onClose={() => setViewer(false)}
      >
        {viewer ? (
          <>
            <button
              className="dlg__x"
              type="button"
              aria-label="Close"
              onClick={() => photosDlg.current?.close()}
            >
              {Ico.close}
            </button>
            <div
              className="pv__main media"
              role="img"
              aria-label="Trip photo"
            >
              <img src={sceneSrc(gallery[g])} alt="" />
            </div>
            <button
              className="pv__nav"
              type="button"
              data-dir="prev"
              aria-label="Previous photo"
              onClick={() => setG((n) => (n + gallery.length - 1) % gallery.length)}
            >
              {Ico.arrow}
            </button>
            <button
              className="pv__nav"
              type="button"
              data-dir="next"
              aria-label="Next photo"
              onClick={() => setG((n) => (n + 1) % gallery.length)}
            >
              {Ico.arrow}
            </button>
            <div className="pv__bar">
              <h2 id="pv-h">{trip.title}</h2>
              <span className="pv__count">
                {g + 1} / {gallery.length}
              </span>
            </div>
          </>
        ) : null}
      </dialog>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt>{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}
