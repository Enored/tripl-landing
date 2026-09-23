import { useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { experienceTypes } from "@/data/categories";

export default function ExperienceTypes() {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);

  return (
    <section className="section-experience-types">
      <div className="tf-container">
        <div className="experience-types-row">
          <button
            type="button"
            className="sw-button sz-56 v2 style-cycle experience-types-nav"
            aria-label="Previous"
            onClick={() => swiper?.slidePrev()}
          >
            <i className="icon-CaretLeft" />
          </button>

          <div className="experience-types-track">
            <Swiper
              className="experience-types-swiper sw-layout"
              watchOverflow
              slidesPerView={3}
              spaceBetween={12}
              breakpoints={{
                0: { slidesPerView: 3, spaceBetween: 10 },
                575: { slidesPerView: 4, spaceBetween: 12 },
                768: { slidesPerView: 5, spaceBetween: 14 },
                992: { slidesPerView: 6, spaceBetween: 16 },
                1200: { slidesPerView: 7, spaceBetween: 18 },
              }}
              onSwiper={setSwiper}
            >
              {experienceTypes.map((item, index) => (
                <SwiperSlide key={`${item.icon}-${item.title}-${index}`}>
                  <Link to={item.href} className="experience-type">
                    <span className="experience-type__icon" aria-hidden="true">
                      <img src={item.iconSrc} alt="" width={48} height={48} />
                    </span>
                    <span className="experience-type__eyebrow">{item.eyebrow}</span>
                    <span className="experience-type__title">{item.title}</span>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <button
            type="button"
            className="sw-button sz-56 v2 style-cycle experience-types-nav"
            aria-label="Next"
            onClick={() => swiper?.slideNext()}
          >
            <i className="icon-CaretRight" />
          </button>
        </div>
      </div>
    </section>
  );
}
