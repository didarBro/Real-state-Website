"use client";

import React, { useState } from "react";
import Image from "next/image";
import { shouldUnoptimizeImage } from "@/lib/utils/image";

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface ImagePair {
  beforeImage?: GalleryImage;
  afterImage: GalleryImage;
}

interface ImageGalleryProps {
  images?: GalleryImage[]; // For backward compatibility
  imagePairs?: ImagePair[]; // New format: pairs of before/after images
}

const ImageGallery = ({ images, imagePairs }: ImageGalleryProps) => {
  const [currentPairIndex, setCurrentPairIndex] = useState(0);

  // Use imagePairs if provided, otherwise fallback to images (backward compatibility)
  const pairs: ImagePair[] =
    imagePairs ||
    (images && images.length > 0
      ? images.map((img) => ({
          afterImage: img,
        }))
      : []);

  // Safety check: if no pairs, return null
  if (!pairs || pairs.length === 0) {
    return null;
  }

  // Get the current pair to display
  const currentPair = pairs[currentPairIndex];
  const beforeImage = currentPair.beforeImage;
  const afterImage = currentPair.afterImage;

  // Handle navigation
  const handlePrevious = () => {
    setCurrentPairIndex((prev) => (prev === 0 ? pairs.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentPairIndex((prev) => (prev >= pairs.length - 1 ? 0 : prev + 1));
  };

  const handleThumbnailClick = (index: number) => {
    setCurrentPairIndex(index);
  };

  return (
    <section className="py-6 sm:py-8 md:py-10 lg:py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="border-2 border-gray-200 rounded-lg p-4 sm:p-5 md:p-6 lg:p-8 bg-white">
          {/* Main Images - Two side by side (Before and After) */}
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 md:gap-6 mb-4 sm:mb-5 md:mb-6">
            {/* Before Image */}
            {beforeImage ? (
              <div className="flex-1 rounded-lg overflow-hidden relative aspect-video">
                <Image
                  src={beforeImage.src}
                  alt={beforeImage.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  unoptimized={shouldUnoptimizeImage(beforeImage.src)}
                />
              </div>
            ) : (
              <div className="flex-1 rounded-lg overflow-hidden relative aspect-video bg-gray-100 flex items-center justify-center">
                <span className="text-gray-400 text-sm">No Before Image</span>
              </div>
            )}

            {/* After Image */}
            {afterImage && (
              <div className="flex-1 rounded-lg overflow-hidden relative aspect-video">
                <Image
                  src={afterImage.src}
                  alt={afterImage.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  unoptimized={shouldUnoptimizeImage(afterImage.src)}
                />
              </div>
            )}
          </div>

          {/* Thumbnail Gallery - Show only afterImage */}
          <div className="flex justify-center gap-2  items-center sm:gap-3 overflow-x-auto pb-3 sm:pb-4 mb-3 sm:mb-4 mt-4 sm:mt-5 md:mt-6 scrollbar-hide">
            {pairs.map((pair, index) => (
              <button
                key={index}
                onClick={() => handleThumbnailClick(index)}
                className={`shrink-0 rounded-lg overflow-hidden mt-2 transition-all duration-300 relative p-0.5 cursor-pointer ${
                  index === currentPairIndex
                    ? "ring-2 ring-green-500"
                    : "opacity-60 hover:opacity-100 ring-2 ring-transparent"
                }`}
              >
                {pair.afterImage && (
                  <Image
                    src={pair.afterImage.src}
                    alt={pair.afterImage.alt}
                    width={112}
                    height={80}
                    className="w-20 h-14 sm:w-24 sm:h-16 md:w-28 md:h-20 object-cover rounded-lg"
                    sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, 112px"
                    unoptimized={shouldUnoptimizeImage(pair.afterImage.src)}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center bg-[#3DB246] rounded-full px-3 sm:px-4 py-2 sm:py-3 gap-2 sm:gap-3 md:gap-4 w-full sm:w-72 md:w-80 mx-auto">
            {/* Left Navigation Button - White circle with black arrow */}
            <button
              onClick={handlePrevious}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border-2 border-white flex items-center justify-center transition-all duration-300 cursor-pointer"
              aria-label="Previous"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="black"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Progress Indicators - Dashes */}
            <div className="flex items-center gap-2 flex-1 justify-center">
              {Array.from({ length: pairs.length }).map((_, index) => {
                const isActive = index === currentPairIndex;
                return (
                  <div
                    key={index}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      isActive ? "bg-white w-8" : "bg-black w-6"
                    }`}
                  />
                );
              })}
            </div>

            {/* Right Navigation Button - White circle with black arrow */}
            <button
              onClick={handleNext}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border-2 border-white flex items-center justify-center transition-all duration-300 cursor-pointer"
              aria-label="Next"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="black"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;
