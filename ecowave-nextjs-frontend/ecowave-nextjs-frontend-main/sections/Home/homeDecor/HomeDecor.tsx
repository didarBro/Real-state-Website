"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatedCounter } from "@/components/common";
import { getImageUrl, shouldUnoptimizeImage } from "@/lib/utils/image";
import { getStatistics } from "@/lib/api/services";
import type { Statistic } from "@/types/api";

type GridItem =
  | {
      type: "image";
      src: string;
      alt: string;
    }
  | {
      type: "stat";
      number: string;
      label: string;
    };

interface HomeDecorProps {
  statistics?: Statistic[]; // Optional: if provided from Server Component
}

const HomeDecor = ({ statistics: initialStatistics = [] }: HomeDecorProps) => {
  const [statistics, setStatistics] = useState<Statistic[]>(initialStatistics);
  const hasFetchedRef = useRef(false);

  console.log(statistics, "statistics 999");

  useEffect(() => {
    // If statistics already provided, skip fetching
    if (initialStatistics && initialStatistics.length > 0) {
      hasFetchedRef.current = true;
      return;
    }

    // Prevent multiple fetches
    if (hasFetchedRef.current) {
      return;
    }

    const fetchStatistics = async () => {
      try {
        hasFetchedRef.current = true;
        const data = await getStatistics();
        console.log(data, "data 88");
        setStatistics(data);
      } catch (error) {
        console.error("Error fetching statistics:", error);
      }
    };

    fetchStatistics();
  }, [initialStatistics]);

  // Transform statistics data into grid items
  // Pattern: Row 1: image, stat, image, stat | Row 2: stat, image, stat, image
  const gridItems: GridItem[] = [];

  if (statistics && statistics.length > 0) {
    // Take first 4 statistics to create 8 grid items (4 images + 4 stats)
    const statsToUse = statistics.slice(0, 4);

    // Ensure we have at least 4 items, pad with empty if needed
    while (statsToUse.length < 4) {
      statsToUse.push({
        title: "",
        projectNumbers: "0",
        image: "",
      });
    }

    // Helper function to get valid image URL
    const getValidImageUrl = (imagePath: string): string | null => {
      if (!imagePath || imagePath.trim() === "") {
        return null;
      }
      const url = getImageUrl(imagePath);
      return url && url.trim() !== "" ? url : null;
    };

    // Row 1: image, stat, image, stat
    // Item 0: image from stat 0
    const imageUrl0 = getValidImageUrl(statsToUse[0].image);
    gridItems.push({
      type: "image",
      src: imageUrl0 || "",
      alt: statsToUse[0].title || "Statistic image 1",
    });
    // Item 1: stat from stat 0
    gridItems.push({
      type: "stat",
      number: statsToUse[0].projectNumbers || "0",
      label: statsToUse[0].title || "Statistic",
    });
    // Item 2: image from stat 1
    const imageUrl1 = getValidImageUrl(statsToUse[1].image);
    gridItems.push({
      type: "image",
      src: imageUrl1 || "",
      alt: statsToUse[1].title || "Statistic image 2",
    });
    // Item 3: stat from stat 1
    gridItems.push({
      type: "stat",
      number: statsToUse[1].projectNumbers || "0",
      label: statsToUse[1].title || "Statistic",
    });

    // Row 2: stat, image, stat, image
    // Item 4: stat from stat 2
    gridItems.push({
      type: "stat",
      number: statsToUse[2].projectNumbers || "0",
      label: statsToUse[2].title || "Statistic",
    });
    // Item 5: image from stat 2
    const imageUrl2 = getValidImageUrl(statsToUse[2].image);
    gridItems.push({
      type: "image",
      src: imageUrl2 || "",
      alt: statsToUse[2].title || "Statistic image 3",
    });
    // Item 6: stat from stat 3
    gridItems.push({
      type: "stat",
      number: statsToUse[3].projectNumbers || "0",
      label: statsToUse[3].title || "Statistic",
    });
    // Item 7: image from stat 3
    const imageUrl3 = getValidImageUrl(statsToUse[3].image);
    gridItems.push({
      type: "image",
      src: imageUrl3 || "",
      alt: statsToUse[3].title || "Statistic image 4",
    });
  }

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20 px-4 md:px-10 container mx-auto">
      <div className="">
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4 sm:mb-6">
            Excellence in Interior Design
          </h2>
          <p className="text-[#4C4C4C] text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
            Creative Solutions, Outstanding Results. Ecowave delivers design
            excellence through innovative ideas and a commitment to functional
            beauty.
          </p>
        </div>

        {/* Grid Section - 2 rows x 4 columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4">
          {gridItems.map((item, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden bg-white shadow-2xl"
            >
              {item.type === "image" ? (
                item.src && item.src.trim() !== "" ? (
                  <div className="relative w-full h-full">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
                      unoptimized={shouldUnoptimizeImage(item.src)}
                    />
                  </div>
                ) : (
                  <div className="relative w-full h-full bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-400 text-sm">No Image</span>
                  </div>
                )
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-white">
                  <AnimatedCounter
                    numberString={item.number}
                    duration={2000}
                    className="text-black font-medium text-5xl sm:text-6xl lg:text-7xl xl:text-8xl mb-2"
                  />
                  <div className="text-[#5B5B5B] text-base sm:text-lg lg:text-xl xl:text-2xl">
                    {item.label}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeDecor;
