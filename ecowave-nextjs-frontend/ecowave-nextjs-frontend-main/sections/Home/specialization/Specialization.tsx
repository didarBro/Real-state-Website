"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { SectionHeading, Loading } from "@/components/ui";
import { getFeaturedServicesCached } from "@/lib/api/services";
import type { ServiceHeroData } from "@/types/api";
import { specializationFallback } from "@/lib/fallback/home/specialization";
import { getImageUrl, shouldUnoptimizeImage } from "@/lib/utils/image";
// --- Configuration ---
const EXPANDED_WIDTH_PERCENT = 45;
const COMPRESSED_WIDTH_PERCENT = (100 - EXPANDED_WIDTH_PERCENT) / 5;
const CONTENT_HEIGHT = 512;
const MOBILE_CONTENT_HEIGHT = 300;

const Specialization = () => {
  const router = useRouter();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [products, setProducts] = useState<ServiceHeroData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getFeaturedServicesCached();
        // Use API data if available, otherwise use fallback
        setProducts(data.length > 0 ? data : specializationFallback);
      } catch (error) {
        console.error("Error fetching featured services:", error);
        // Use fallback data on error
        setProducts(specializationFallback);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Use fallback data if no products available
  const displayProducts =
    products.length > 0 ? products : specializationFallback;
  const defaultWidth =
    displayProducts.length > 0 ? 100 / displayProducts.length : 0;

  if (loading) {
    return (
      <section className="w-full bg-white px-4 md:px-10 container mx-auto py-12 sm:py-16 lg:py-20">
        <Loading
          variant="spinner"
          size="lg"
          type="container"
          text="Loading services..."
          minHeight="400px"
        />
      </section>
    );
  }

  return (
    <section className="w-full bg-white px-4 md:px-10 container mx-auto py-12 sm:py-16 lg:py-20">
      <div className="">
        {/* Header Section */}
        <SectionHeading
          title="Our Specialization"
          description="Our specialization focuses on creating functional, elegant, and sustainable interior spaces tailored to both residential and commercial needs."
          alignment="center"
          textColor="black"
          maxWidth="max-w-3xl"
        />

        {/* Mobile Grid Layout (Small Devices) */}
        <div className="md:hidden grid grid-cols-2 gap-3 px-4">
          {displayProducts.map((item, index) => {
            const imageUrl = getImageUrl(item.hero.image);

            return (
              <div
                key={item.slug || index}
                className="relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 cursor-pointer hover:shadow-xl"
                style={{ height: `${MOBILE_CONTENT_HEIGHT}px` }}
                onClick={() => {
                  if (item.slug) {
                    router.push(`/services/${item.slug}`);
                  }
                }}
              >
                {/* Background Image */}
                <Image
                  src={imageUrl}
                  alt={item.hero.title}
                  width={500}
                  height={500}
                  className="absolute inset-0 w-full h-full object-cover"
                  unoptimized={shouldUnoptimizeImage(imageUrl)}
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/40 w-full h-full transition-opacity duration-300 hover:bg-black/50"></div>

                {/* Number Circle */}
                <div className="absolute top-3 left-3 bg-black/50 text-white w-8 h-8 rounded-full border border-black/40 flex items-center justify-center text-sm font-bold z-20">
                  {index + 1}
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-4 text-white z-10">
                  {/* Subtitle */}
                  <div className="mt-8">
                    <h2 className="text-lg font-semibold">{item.hero.title}</h2>
                  </div>

                  {/* Description */}
                  <div className="opacity-90">
                    <p className="text-xs leading-relaxed line-clamp-2">
                      {item.hero.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop/Tablet Horizontal Layout (Medium and Large Devices) */}
        <div
          className="hidden md:flex w-full overflow-hidden p-0"
          style={{ height: `${CONTENT_HEIGHT}px` }}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {displayProducts.map((item, index) => {
            const cardIndex = index + 1;
            let currentWidth = defaultWidth;

            if (hoveredIndex !== null) {
              if (hoveredIndex === cardIndex) {
                currentWidth = EXPANDED_WIDTH_PERCENT;
              } else {
                currentWidth = COMPRESSED_WIDTH_PERCENT;
              }
            }

            const isHovered = hoveredIndex === cardIndex;
            const imageUrl = getImageUrl(item.hero.image);

            return (
              <div
                key={item.slug || index}
                className={`relative overflow-hidden shadow-lg transition-all duration-700 ease-in-out cursor-pointer group shrink-0`}
                style={{
                  width: `${currentWidth}%`,
                  minWidth: hoveredIndex !== null && !isHovered ? "80px" : "0",
                }}
                onMouseEnter={() => setHoveredIndex(cardIndex)}
                onClick={() => {
                  if (item.slug) {
                    router.push(`/services/${item.slug}`);
                  }
                }}
              >
                {/* Background Image */}
                <Image
                  src={imageUrl}
                  alt={item.hero.title}
                  width={500}
                  height={500}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-in-out ${
                    isHovered ? "scale-110" : "scale-100"
                  }`}
                  unoptimized={shouldUnoptimizeImage(imageUrl)}
                />

                {/* Dark Overlay */}
                <div
                  className={`absolute inset-0 bg-black/20 w-full h-full transition-all duration-700 ease-in-out`}
                ></div>

                {/* This number circle remains visually fixed at top-4 left-4 in the card */}
                <div
                  className={`absolute top-3 md:top-4 bg-black/30 text-white left-3 md:left-4 w-8 h-8 md:w-10 md:h-10 rounded-full border border-black/40 flex items-center justify-center text-sm md:text-lg font-bold z-20 transition-opacity duration-300 ${
                    isHovered ? "opacity-0 md:opacity-100" : "opacity-100"
                  }`}
                >
                  {index + 1}
                </div>

                {/* Content Wrapper */}
                <div className="absolute inset-0 flex p-4 md:p-6 text-white z-10 transition-all duration-700 ease-in-out">
                  {/* 1. Compressed/Default Content (Vertical Text) */}
                  <div
                    className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
                      isHovered
                        ? "opacity-0 pointer-events-none"
                        : "opacity-100"
                    }`}
                  >
                    {/* Vertical Text */}
                    <p className="text-lg md:text-xl font-medium whitespace-nowrap origin-center transform -rotate-90">
                      {item.hero.title}
                    </p>
                  </div>

                  {/* 2. Expanded Content (Visible on Hover) */}
                  <div
                    className={`absolute top-0 left-0 w-full h-full p-4 flex flex-col  transition-opacity duration-700 ease-in-out ${
                      isHovered
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                    }`}
                  >
                    {/* Subtitle Container (Top) */}
                    <div className="flex items-center space-x-4 ml-8 md:ml-12">
                      {/* The number is now *visually* provided by the absolute element outside this div */}
                      <h2 className="text-xl md:text-2xl mt-1 font-light">
                        {item.hero.title}
                      </h2>
                    </div>

                    {/* Content (Middle/Bottom) */}
                    <div className="flex flex-col p-3 md:p-5 flex-1 justify-end">
                      {/* Description and Arrow Icon Container */}
                      <div className="flex justify-between items-end w-full">
                        {/* Description (Smooth Upward Transition) */}
                        <p
                          className={`text-sm md:text-lg font-medium tracking-wider leading-relaxed pr-2 md:pr-4 max-w-[70%] transition-all ease-out duration-500 ${
                            isHovered
                              ? "opacity-100 translate-y-0 delay-700"
                              : "opacity-0 translate-y-4"
                          }`}
                        >
                          {item.hero.description}
                        </p>

                        {/* Arrow Icon (Rotated) */}
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white flex items-center justify-center text-lg font-bold transform rotate-320 shrink-0">
                          <svg
                            className="w-4 h-4 md:w-5 md:h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M17 8l4 4m0 0l-4 4m4-4H3"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Specialization;
