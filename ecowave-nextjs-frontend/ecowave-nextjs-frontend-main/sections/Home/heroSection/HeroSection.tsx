"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import ServiceHero from "@/components/ui/ServiceHero";
import { heroFallback } from "@/lib/fallback/home/hero";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

export default function HeroSection() {
  // Use fallback data - can be extended to fetch from API if needed
  const heroSlides = heroFallback;

  return (
    <div className="mt-20 relative">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        effect="fade"
        fadeEffect={{
          crossFade: true,
        }}
        speed={1000}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={{
          nextEl: ".hero-next",
          prevEl: ".hero-prev",
        }}
        className="hero-swiper"
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={index}>
            <ServiceHero
              title={slide.title}
              description={slide.description}
              buttonText={slide.buttonText || "Start a Project"}
              buttonHref={slide.buttonHref || "/contact"}
              backgroundImage={slide.backgroundImage}
              overlayOpacity={20}
              height={{
                mobile: "600px",
                tablet: "700px",
                desktop: "850px",
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Styles for Pagination */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          .hero-swiper .swiper-pagination {
            bottom: 20px !important;
            z-index: 20;
          }
          .hero-swiper .swiper-pagination-bullet {
            width: 12px;
            height: 12px;
            background: rgba(255, 255, 255, 0.5);
            opacity: 1;
            transition: all 0.3s ease;
          }
          .hero-swiper .swiper-pagination-bullet-active {
            background: #fff;
            width: 32px;
            border-radius: 6px;
          }
          .hero-swiper {
            width: 100%;
            height: 100%;
          }
          @media (min-width: 640px) {
            .hero-swiper .swiper-pagination {
              bottom: 30px !important;
            }
          }
        `,
        }}
      />
    </div>
  );
}
