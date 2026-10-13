import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import { socialPills } from "@/data/socialPills";

export default function SocialPills() {
  return (
    <section className="section-social-pills">
      <div className="tf-container">
        <div className="social-pills-fade">
          <Swiper
            className="social-pills-swiper sw-layout"
            modules={[FreeMode]}
            freeMode={{
              enabled: true,
              momentum: true,
              momentumRatio: 0.85,
            }}
            grabCursor
            slidesPerView="auto"
            spaceBetween={12}
            watchOverflow
          >
            {socialPills.map((item, index) => (
              <SwiperSlide key={`${item.icon}-${item.label}-${index}`}>
                <a
                  href={item.href}
                  {...(item.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="social-pill social-item d-flex align-items-center justify-content-center text-body-1 fw-7 gap_8"
                >
                  <i className={item.icon} aria-hidden="true" />
                  {item.label}
                </a>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
