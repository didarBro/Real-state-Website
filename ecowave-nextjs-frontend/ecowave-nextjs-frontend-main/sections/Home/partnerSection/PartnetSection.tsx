"use client";

import { useState, useEffect, useRef } from "react";
import Marquee from "react-fast-marquee";
import Image from "next/image";
import { Loading } from "@/components/ui";
import { getImageUrl, shouldUnoptimizeImage } from "@/lib/utils/image";
import { getPartners } from "@/lib/api/services";
import type { Partner } from "@/types/api";

interface PartnerSectionProps {
  partners?: Partner[]; // Optional: if provided from Server Component
}

const PartnerSection = ({ partners: initialPartners }: PartnerSectionProps) => {
  const [partners, setPartners] = useState<Partner[]>(initialPartners || []);
  const [loading, setLoading] = useState(!initialPartners || initialPartners.length === 0);
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    // If partners already provided, skip fetching
    if (initialPartners && initialPartners.length > 0) {
      hasFetchedRef.current = true;
      return;
    }

    // Prevent multiple fetches
    if (hasFetchedRef.current) {
      return;
    }

    const fetchPartners = async () => {
      try {
        hasFetchedRef.current = true;
        setLoading(true);
        const data = await getPartners();
        setPartners(data);
      } catch (error) {
        console.error("Error fetching partners:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPartners();
  }, [initialPartners]);

  if (loading) {
    return (
      <section className="py-12 sm:py-16 lg:py-20 bg-white px-4 md:px-10 container mx-auto">
        <Loading
          variant="dots"
          size="md"
          type="container"
          text="Loading partners..."
          minHeight="200px"
        />
      </section>
    );
  }

  // If no partners, don't render the section
  if (!partners || partners.length === 0) {
    return null;
  }

  // Duplicate partners array for seamless loop
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white px-4 md:px-10 container mx-auto">
      <div className="">
        {/* Heading */}
        <div className="text-center mb-6 sm:mb-8 lg:mb-12">
          <h2 className="text-sm sm:text-base lg:text-md font-bold text-[#344054]">
            Trusted by the world&apos;s most innovative teams
          </h2>
        </div>

        {/* Marquee Container */}
        <div className="space-y-6 sm:space-y-8">
          {/* First Row - Scrolling Right */}
          <Marquee
            speed={50}
            gradient={false}
            pauseOnHover={true}
            className="py-4"
          >
            {duplicatedPartners?.map((partner, index) => {
              const imageUrl = getImageUrl(partner?.image);
              if (!imageUrl || !partner?.image) {
                return null;
              }
              return (
                <div
                  key={`${partner.id}-${index}`}
                  className="flex items-center justify-center mx-4 sm:mx-8 md:mx-12 lg:mx-16 h-12 sm:h-16 lg:h-20 w-24 sm:w-32 md:w-40 lg:w-48"
                >
                  <div className="opacity-70 hover:opacity-100 transition-opacity duration-300 relative w-full h-full">
                    <Image
                      src={imageUrl}
                      alt={partner.title || "Partner logo"}
                      fill
                      className="object-contain"
                      sizes="(max-width: 640px) 100px, (max-width: 1024px) 150px, 200px"
                      unoptimized={shouldUnoptimizeImage(imageUrl)}
                      onError={() => {
                        console.error("Image failed to load:", imageUrl);
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </Marquee>

          {/* Second Row - Scrolling Left */}
          <Marquee
            speed={50}
            direction="right"
            gradient={false}
            pauseOnHover={true}
            className="py-4"
          >
            {duplicatedPartners.map((partner, index) => {
              const imageUrl = getImageUrl(partner?.image);
              if (!imageUrl || !partner?.image) {
                return null;
              }
              return (
                <div
                  key={`${partner.id}-reverse-${index}`}
                  className="flex items-center justify-center mx-4 sm:mx-8 md:mx-12 lg:mx-16 h-12 sm:h-16 lg:h-20 w-24 sm:w-32 md:w-40 lg:w-48"
                >
                  <div className="opacity-70 hover:opacity-100 transition-opacity duration-300 relative w-full h-full">
                    <Image
                      src={imageUrl}
                      alt={partner.title || "Partner logo"}
                      fill
                      className="object-contain"
                      sizes="(max-width: 640px) 100px, (max-width: 1024px) 150px, 200px"
                      unoptimized={shouldUnoptimizeImage(imageUrl)}
                      onError={() => {
                        console.error("Image failed to load:", imageUrl);
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default PartnerSection;
