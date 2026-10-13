import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import Reveal from "@/components/common/Reveal";
import { media } from "@/data/media";

const adventureCards = [
  {
    id: 7,
    imgSrc: media.galle.fort,
    title: "Heritage",
    description: "Ramparts, temples, and stories older than maps.",
  },
  {
    id: 8,
    imgSrc: media.ella.town,
    title: "Hills",
    description: "Tea estates, cool air, and slow train rides.",
  },
  {
    id: 9,
    imgSrc: media.sigiriya,
    title: "Culture",
    description: "Rock fortresses and frescoes above the jungle.",
  },
  {
    id: 10,
    imgSrc: media.anuradhapura,
    title: "Ruins",
    description: "Dagobas and ruins of the first capital.",
  },
  {
    id: 11,
    imgSrc: media.polonnaruwa.vatadage,
    title: "History",
    description: "Stone cities and carved guardians in the heat.",
  },
  {
    id: 12,
    imgSrc: media.mirissa.beach,
    title: "Beaches",
    description: "Clear bays made for swimming and stillness.",
  },
  {
    id: 13,
    imgSrc: media.kandy.city,
    title: "Temples",
    description: "Temple rites and hill-capital lakesides.",
  },
  {
    id: 14,
    imgSrc: media.surf,
    title: "Surf",
    description: "Warm water breaks and empty morning beaches.",
  },
  {
    id: 15,
    imgSrc: media.mirissa.dive,
    title: "Ocean",
    description: "Dive boats and blue-water afternoons.",
  },
  {
    id: 16,
    imgSrc: media.mihinthale,
    title: "Sacred",
    description: "Stairways into Sri Lanka's oldest monastery.",
  },
  {
    id: 17,
    imgSrc: media.negombo,
    title: "Coast",
    description: "Fishing harbours and easy first-night stays.",
  },
  {
    id: 18,
    imgSrc: media.landscape.tripadvisor,
    title: "Wildlife",
    description: "Jeep trails and wild moments at dawn.",
  },
];

export default function FeatureImageCards() {
  return (
    <section className="section-feature-images">
      <div className="tf-container sw-layout">
        <Reveal className="heading-section d-flex justify-content-between mb_28">
          <h3>Pick Your Adventure</h3>
          <div className="wrap-sw-button d-flex gap_12 md-hide">
            <div className="sw-button sz-56 v2 style-cycle nav-prev-layout snbp-feature-images">
              <i className="icon-CaretLeft" />
            </div>
            <div className="sw-button sz-56 v2 style-cycle nav-next-layout snbn-feature-images">
              <i className="icon-CaretRight" />
            </div>
          </div>
        </Reveal>
        <Swiper
          className="swiper feature-images-swiper"
          spaceBetween={12}
          loop
          speed={700}
          autoplay={{
            delay: 2200,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            0: { slidesPerView: 2, spaceBetween: 10 },
            768: { slidesPerView: 3, spaceBetween: 14 },
            1200: { slidesPerView: 5, spaceBetween: 16 },
          }}
          modules={[Autoplay, Navigation]}
          navigation={{
            prevEl: ".snbp-feature-images",
            nextEl: ".snbn-feature-images",
          }}
        >
          {adventureCards.map((card, index) => (
            <SwiperSlide className="swiper-slide" key={`${card.id}-${index}`}>
              <div className="feature-post-item style-default hover-image-translate feature-images-card">
                <div
                  className="img-style"
                  style={{ aspectRatio: "328 / 246" }}
                >
                  <img
                    className="lazyload"
                    srcSet={`${card.imgSrc} 328w`}
                    sizes="(max-width: 328px) 100vw, 328px"
                    width={328}
                    height={246}
                    alt={card.title}
                    src={card.imgSrc}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="feature-images-overlay">
                    <h5 className="feature-images-card__title">{card.title}</h5>
                    <p className="feature-images-card__desc">{card.description}</p>
                  </div>
                  <Link
                    to={`/single-post-1/${card.id}`}
                    className="overlay-link"
                    aria-label={card.title}
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
