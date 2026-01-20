'use client';

import React, { useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import type { CompanyOwnerHonor } from '@/types/api';

import 'swiper/css';
import 'swiper/css/navigation';

interface HonoredProps {
  honors: CompanyOwnerHonor[];
}

const Honored = ({ honors }: HonoredProps) => {
  // 1. Fix: Ensure there are enough slides for the loop to function.
  // If we have less than 6 items, we triple the array internally.
  const displayHonors = useMemo(() => {
    if (!honors || honors.length === 0) return [];
    return honors.length < 6 ? [...honors, ...honors, ...honors] : honors;
  }, [honors]);

  if (displayHonors.length === 0) return null;

  return (
    <section className="w-full bg-[#0a0a0a] text-white overflow-hidden  py-16 sm:py-20 md:py-24 px-4 sm:px-5">
      <div className="mx-auto   container  overflow-hidden text-center">
        <div className="mb-10 sm:mb-12 md:mb-14">
          <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-semibold mb-3 sm:mb-4 px-4">
            Honored for Excellence
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-neutral-400 max-w-[280px] sm:max-w-[480px] md:max-w-[640px] mx-auto leading-6 sm:leading-7 px-4">
            Looking at its layout. The point of using very perfectly is that it has a more-or-less normal distribution of letters, as opposed
          </p>
        </div>

        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          centeredSlides={true}
          loop={displayHonors.length > 1}
          // 2. Start from the beginning of the list
          initialSlide={0} 
          speed={800}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          navigation={{
            nextEl: '.next-btn',
            prevEl: '.prev-btn',
          }}
          breakpoints={{
            280: { slidesPerView: 1, spaceBetween: 20 },
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 2.5, spaceBetween: 30 },
            1400: { slidesPerView: 3, spaceBetween: 50 },
          }}
          // Ensures the loop doesn't get "stuck"
          watchSlidesProgress={true}
          className="pb-10 !overflow-visible"
        >
          {displayHonors.map((award, index) => (
            <SwiperSlide key={`${award.id}-${index}`} className="flex  justify-center">
              {({ isActive }) => (
                <div
                  className={`flex h-[250px] md:h-[280px] w-full  sm:max-w-[380px] lg:max-w-[350px] xl:max-w-[480px] flex-col items-center justify-center rounded-lg bg-white px-6 sm:px-8 py-8 sm:py-10 text-black shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-500 ease-in-out ${
                    isActive ? 'opacity-100 scale-100' : 'opacity-40 scale-90'
                  }`}
                >
                  <span className="mb-3 sm:mb-4 text-[10px] sm:text-xs text-neutral-500 text-center line-clamp-1 uppercase">
                    {award.org}
                  </span>
                  <div className="mb-3 sm:mb-4 flex flex-col items-center">
                    <span className="text-3xl sm:text-4xl">🏆</span>
                    <div className="-mt-1 h-1 w-8 sm:w-10 rounded bg-neutral-800" />
                  </div>
                  <h3 className="mb-2 text-base sm:text-lg font-bold text-neutral-900 text-center px-2">
                    {award.title}
                  </h3>
                  <p className="mb-2 sm:mb-3 text-sm sm:text-base font-semibold text-green-600">
                    {award.year}
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-neutral-600 max-w-[240px] sm:max-w-xs text-center px-2 line-clamp-3">
                    {award.desc}
                  </p>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3 sm:gap-4">
          <button className="prev-btn flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-neutral-700 text-white transition hover:bg-white hover:text-black cursor-pointer">
            ←
          </button>
          <button className="next-btn flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white text-black transition hover:bg-neutral-200 cursor-pointer">
            →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Honored;