import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import Reveal from "@/components/common/Reveal";
import { testimonials } from "@/data/testimonials";

function Stars({ count }: { count: number }) {
  return (
    <div className="testimonial-card__stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className="testimonial-card__star"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.5"
            d="M12 2.5l2.9 5.88 6.5.95-4.7 4.58 1.11 6.47L12 17.77l-5.81 3.06 1.11-6.47-4.7-4.58 6.5-.95L12 2.5z"
          />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="section-testimonials tf-spacing-1">
      <div className="tf-container sw-layout">
        <Reveal className="heading-section d-flex justify-content-between mb_28">
          <h3>What Travellers Say</h3>
          <div className="wrap-sw-button d-flex gap_12 md-hide">
            <div className="sw-button sz-56 v2 style-cycle nav-prev-layout snbp-testimonials">
              <i className="icon-CaretLeft" />
            </div>
            <div className="sw-button sz-56 v2 style-cycle nav-next-layout snbn-testimonials">
              <i className="icon-CaretRight" />
            </div>
          </div>
        </Reveal>
        <Swiper
          className="swiper"
          spaceBetween={15}
          loop
          speed={700}
          autoplay={{
            delay: 2200,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            575: { slidesPerView: 2, spaceBetween: 20 },
            768: { slidesPerView: 3, spaceBetween: 24 },
            992: { slidesPerView: 3, spaceBetween: 32 },
            1200: { slidesPerView: 4, spaceBetween: 40 },
          }}
          modules={[Autoplay, Navigation, Pagination]}
          pagination={{
            clickable: true,
            el: ".spd-testimonials",
          }}
          navigation={{
            prevEl: ".snbp-testimonials",
            nextEl: ".snbn-testimonials",
          }}
        >
          {testimonials.map((item) => (
            <SwiperSlide className="swiper-slide" key={item.id}>
              <article className="testimonial-card">
                <div className="testimonial-card__avatar">
                  <img
                    src={item.avatar}
                    alt={item.name || item.title}
                    width={120}
                    height={120}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h5 className="testimonial-card__title">{item.title}</h5>
                <Stars count={item.rating} />
                <p className="testimonial-card__excerpt text-body-1">{item.excerpt}</p>
                {item.name ? (
                  <p className="testimonial-card__name">{item.name}</p>
                ) : null}
                <a
                  href={item.href || "#"}
                  className="testimonial-card__link"
                >
                  Read full review
                  <i className="icon-CaretRight" aria-hidden="true" />
                </a>
              </article>
            </SwiperSlide>
          ))}
          <div className="sw-dots sw-pagination-layout mt_22 justify-content-center d-flex d-md-none spd-testimonials" />
        </Swiper>
      </div>
    </section>
  );
}
