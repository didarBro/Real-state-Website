"use client";

import Image from "next/image";
import { Button } from "@/components/ui";
import { useEffect, useRef } from "react";

const projects = [
  {
    id: 1,
    category: "Commercial",
    isDetailed: false,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop",
  },
  {
    id: 2,
    category: "Renovation",
    isDetailed: false,
    image:
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=600&h=600&fit=crop",
  },
  {
    id: 3,
    category: "Commercial",
    isDetailed: true,
    title: "Commercial",
    location: "Gulshan, Dhaka",
    duration: "6-12 Weeks",
    aesthetics: "All Aesthetics",
    description:
      "Industrial chic meets contemporary comfort in this thoughtfully designed urban loft.",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=600&fit=crop",
  },
  {
    id: 4,
    category: "Urban Planning",
    isDetailed: false,
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=600&fit=crop",
  },
  {
    id: 5,
    category: "Interior Design",
    isDetailed: false,
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=600&fit=crop",
  },
  {
    id: 6,
    category: "Residential",
    isDetailed: false,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=600&fit=crop",
  },
  {
    id: 7,
    category: "Landscape Design",
    isDetailed: false,
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a04801b5?w=600&h=600&fit=crop",
  },
  {
    id: 8,
    category: "Architecture",
    isDetailed: true,
    title: "Modern Architecture",
    location: "Banani, Dhaka",
    duration: "8-14 Weeks",
    aesthetics: "Modern Minimalist",
    description:
      "A stunning blend of modern architecture and sustainable design principles creating a harmonious living space.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=600&fit=crop",
  },
  {
    id: 9,
    category: "Commercial",
    isDetailed: false,
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=600&fit=crop",
  },
  {
    id: 10,
    category: "Restoration",
    isDetailed: false,
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=600&fit=crop",
  },
  {
    id: 11,
    category: "Urban Design",
    isDetailed: false,
    image:
      "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600&h=600&fit=crop",
  },
  {
    id: 12,
    category: "Interior Design",
    isDetailed: true,
    title: "Luxury Interior",
    location: "Dhanmondi, Dhaka",
    duration: "10-16 Weeks",
    aesthetics: "Luxury Contemporary",
    description:
      "Elegant luxury interior design featuring premium materials and sophisticated color palettes for the modern homeowner.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&h=600&fit=crop",
  },
];

const SeeMoreProject = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Find first detailed card and scroll to center it
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cards = container.querySelectorAll('[data-card-type="detailed"]');
      if (cards[0]) {
        const card = cards[0] as HTMLElement;
        const cardLeft = card.offsetLeft;
        const cardWidth = card.offsetWidth;
        const containerWidth = container.offsetWidth;
        const scrollPosition = cardLeft - (containerWidth - cardWidth) / 2;
        container.scrollTo({ left: scrollPosition, behavior: "smooth" });
      }
    }
  }, []);

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20 container mt-32 mx-auto px-4 md:px-10">
      <div>
        {/* Section Title */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 text-center mb-8 sm:mb-12">
          See More Projects
        </h2>

        {/* Horizontal Scrollable Cards Container */}
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="overflow-x-auto scrollbar-hide pb-4 scroll-smooth snap-x snap-mandatory"
          >
            <div className="flex gap-4 sm:gap-6 md:gap-8 items-center min-w-max">
              {projects.map((project) => {
                const isMiddleCard = project.isDetailed;
                const cardWidth = isMiddleCard
                  ? "w-[320px] sm:w-[380px] md:w-[450px] lg:w-[500px]"
                  : "w-[200px] sm:w-[240px] md:w-[280px] lg:w-[300px]";
                const cardHeight = isMiddleCard
                  ? "h-[450px] sm:h-[500px] md:h-[550px] lg:h-[600px]"
                  : "h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px]";

                return (
                  <div
                    key={project.id}
                    data-card-type={isMiddleCard ? "detailed" : "simple"}
                    className={`${cardWidth} ${cardHeight} shrink-0 relative group rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 ${
                      isMiddleCard ? "snap-center" : "snap-start"
                    }`}
                  >
                    {/* Image with Dark Overlay */}
                    <div className="relative w-full h-full">
                      <Image
                        src={project.image}
                        alt={project.category}
                        fill
                        className="object-cover"
                      />
                      {/* Dark Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-black/50" />
                    </div>

                    {/* Content Overlay */}
                    {isMiddleCard ? (
                      // Detailed Card Content
                      <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6 md:p-8">
                        {/* Top Content */}
                        <div>
                          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
                            {project.title}
                          </h3>
                          <p className="text-sm sm:text-base text-white/90 mb-4 sm:mb-6">
                            {project.location}
                          </p>

                          {/* Project Details */}
                          <div className="flex flex-col gap-2 sm:gap-3 mb-4">
                            <div className="flex items-center gap-2 text-white text-xs sm:text-sm">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <circle
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="white"
                                  strokeWidth="2"
                                  fill="none"
                                />
                                <path
                                  d="M12 6V12L16 14"
                                  stroke="white"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                />
                              </svg>
                              <span>{project.duration}</span>
                            </div>
                            <div className="flex items-center gap-2 text-white text-xs sm:text-sm">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M12 2L2 7L12 12L22 7L12 2Z"
                                  fill="white"
                                />
                                <path
                                  d="M2 17L12 22L22 17"
                                  stroke="white"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  fill="none"
                                />
                                <path
                                  d="M2 12L12 17L22 12"
                                  stroke="white"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  fill="none"
                                />
                              </svg>
                              <span>{project.aesthetics}</span>
                            </div>
                          </div>

                          {/* Description */}
                          <p className="text-xs sm:text-sm text-white/90 leading-relaxed mb-4">
                            {project.description}
                          </p>
                        </div>

                        {/* Bottom Button */}
                        <div>
                          <Button
                            variant="primary"
                            size="sm"
                            className="bg-[#3DB246] hover:bg-[#16a34a] text-white rounded-lg px-4 py-2.5 text-sm font-medium"
                          >
                            Learn More →
                          </Button>
                        </div>
                      </div>
                    ) : (
                      // Simple Card Content
                      <div className="absolute inset-0 flex items-end justify-center p-4 sm:p-6">
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-center">
                          {project.category}
                        </h3>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeeMoreProject;
