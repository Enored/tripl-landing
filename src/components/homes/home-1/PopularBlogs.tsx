import { featurePosts2 } from "@/data/blogs";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import BlogCard1 from "@/components/blog-cards/BlogCard1";
import Reveal from "@/components/common/Reveal";

export default function PopularBlogs() {
  return (
    <div className="section-most-popular tf-spacing-1">
      <div className="tf-container sw-layout">
        <Reveal className="heading-section d-flex justify-content-between mb_28">
          <h3>Journeys Travellers Are Booking</h3>
          <div className="wrap-sw-button d-flex gap_12 md-hide">
            <div className="sw-button sz-56 v2 style-cycle nav-prev-layout snbp6">
              <i className="icon-CaretLeft" />
            </div>
            <div className="sw-button sz-56 v2 style-cycle nav-next-layout snbn6">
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
            575: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
            992: {
              slidesPerView: 3,
              spaceBetween: 40,
            },
            1200: {
              slidesPerView: 4,
              spaceBetween: 40,
            },
          }}
          modules={[Autoplay, Navigation, Pagination]}
          pagination={{
            clickable: true,
            el: ".spd6",
          }}
          navigation={{
            prevEl: ".snbp6",
            nextEl: ".snbn6",
          }}
        >
          {featurePosts2.map((post, index) => (
            <SwiperSlide className="swiper-slide" key={index}>
              <BlogCard1
                post={post}
                showDiscount
                showReadTime={false}
                showDate={false}
              />
            </SwiperSlide>
          ))}
          <div className="sw-dots sw-pagination-layout mt_22 justify-content-center d-flex d-md-none spd6" />
        </Swiper>
      </div>
    </div>
  );
}
