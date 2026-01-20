"use client";

import Image from "next/image";
import { shouldUnoptimizeImage } from "@/lib/utils/image";
import type { Testimonial } from "@/types/api";

interface MobileTestimonialCardProps {
  testimonial: Testimonial;
  isActive: boolean;
}

const MobileTestimonialCard = ({
  testimonial,
  isActive,
}: MobileTestimonialCardProps) => {
  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-2 justify-center mb-4">
        {Array.from({ length: 5 }, (_, index) => (
          <svg
            key={index}
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill={index < rating ? "#FFD700" : "none"}
            stroke={index < rating ? "#FFD700" : "#FFD700"}
            strokeWidth="1.5"
          >
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <div
      className={`w-full max-w-sm mx-auto px-4 transition-all duration-700 ease-in-out ${
        isActive
          ? "opacity-100 scale-100 z-10 relative"
          : "opacity-0 scale-95 absolute pointer-events-none left-0 right-0"
      }`}
    >
      <div className="bg-[#1a1a1a] rounded-2xl p-6 sm:p-8 text-white shadow-2xl">
        {/* Stars Rating */}
        {renderStars(testimonial.rating)}

        {/* Headline */}
        <h3 className="text-xl sm:text-2xl font-bold mb-4 text-center text-white">
          {testimonial.headline}
        </h3>

        {/* Testimonial Text */}
        <p className="text-base sm:text-lg text-gray-200 leading-relaxed mb-8 text-center min-h-[100px] flex items-center justify-center">
          {testimonial.text}
        </p>

        {/* Client Info */}
        <div className="flex flex-col items-center pt-6 border-t border-gray-700">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden mb-4 border-2 border-white/30 shadow-lg">
            {testimonial.image ? (
              <Image
                src={testimonial.image}
                alt={testimonial.name}
                fill
                className="object-cover"
                unoptimized={shouldUnoptimizeImage(testimonial.image)}
              />
            ) : (
              <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
            )}
          </div>
          <div className="text-center">
            <p className="font-bold text-lg sm:text-xl mb-2 text-white">
              {testimonial.name}
            </p>
            <p className="text-sm sm:text-base text-gray-400">
              {testimonial.title}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileTestimonialCard;
