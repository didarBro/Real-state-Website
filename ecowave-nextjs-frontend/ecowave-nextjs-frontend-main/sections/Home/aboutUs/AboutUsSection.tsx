"use client";

import React from "react";
import Image from "next/image";
import { useState } from "react";
import { Button, SectionHeading } from "@/components/ui";
import { aboutUsFallback } from "@/lib/fallback/home/aboutUs";

const AboutUsSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Use fallback data - can be extended to fetch from API if needed
  const aboutUsData = aboutUsFallback;
  const galleryImages = aboutUsData.galleryImages;
  const features = aboutUsData.features;

  return (
    <section className="w-full bg-white dark:bg-white py-12 sm:py-16 lg:py-20 container mx-auto px-4 md:px-10">
      <div>
        {/* Top Section - Header, Description, and Button */}
        <SectionHeading
          title="About Us"
          description={aboutUsData.description}
          alignment="left"
          textColor="black"
          maxWidth="max-w-2xl"
          descriptionClassName="max-w-lg"
          button={
            <Button
              href="/about-us"
              variant="secondary"
              size="md"
              icon={
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 4L10.59 5.41L16.17 11H4V13H16.17L10.59 18.59L12 20L20 12L12 4Z"
                    fill="white"
                  />
                </svg>
              }
            >
              LEARN MORE
            </Button>
          }
        />

        {/* Bottom Section - Gallery and Features Card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-stretch">
          {/* Left Side - Image Gallery with Hover Effect */}
          <div className="relative h-full min-h-[300px] sm:min-h-[350px] rounded-lg overflow-hidden">
            {/* Default View - 3 Images Grid */}
            <div
              className={`absolute inset-0 grid grid-cols-3 gap-1 transition-all duration-1000 ease-in-out ${
                hoveredIndex !== null
                  ? "opacity-0 scale-95 pointer-events-none"
                  : "opacity-100 scale-100"
              }`}
            >
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="relative w-full h-full overflow-hidden bg-gray-200 cursor-pointer group"
                  onMouseEnter={() => setHoveredIndex(index)}
                >
                  <Image
                    src={image}
                    alt={`Gallery image ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                </div>
              ))}
            </div>

            {/* Hovered View - Single Large Image */}
            <div
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                hoveredIndex !== null
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105 pointer-events-none"
              }`}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Main Large Image */}
              {hoveredIndex !== null && (
                <div className="relative w-full h-full">
                  <Image
                    src={galleryImages[hoveredIndex]}
                    alt={`Featured image`}
                    fill
                    className="object-cover transition-all duration-700 ease-out"
                  />
                  {/* Dark Gradient Overlay on Left */}
                  <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#1a1a1a] to-transparent transition-opacity duration-700" />

                  {/* Thumbnail Strip */}
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    {galleryImages.map((image, index) => (
                      <div
                        key={index}
                        className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded overflow-hidden cursor-pointer border-2 transition-all duration-500 ease-out ${
                          hoveredIndex === index
                            ? "border-[#4CAF50] scale-110 shadow-lg"
                            : "border-white/50 hover:border-white hover:scale-105"
                        }`}
                        onMouseEnter={() => setHoveredIndex(index)}
                      >
                        <Image
                          src={image}
                          alt={`Thumbnail ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Side - Features Card */}
          <div className="bg-[#F7F7F7] border border-[#D4D3D3] rounded-lg overflow-hidden h-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 h-full">
              {features.map((feature, index) => (
                <div
                  key={feature.id}
                  className={`space-y-3 p-6 sm:p-8 lg:p-10 border-[#E0E0E0] h-full flex flex-col ${
                    index % 2 === 1 ? "sm:border-l" : ""
                  } ${index >= 2 ? "border-t" : ""} border-[0.3px]`}
                >
                  {/* Icon Circle */}
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white border border-[#E0E0E0] flex items-center justify-center text-black">
                      {feature.icon}
                    </div>

                    {/* Title */}
                    <h3 className="text-black font-bold text-base sm:text-lg">
                      {feature.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-[#999999] text-xs sm:text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
