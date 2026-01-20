"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { getImageUrl, shouldUnoptimizeImage } from "@/lib/utils/image";

export interface ProjectCard {
  id: number;
  title: string;
  location?: string;
  duration?: string;
  aesthetics?: string;
  description?: string;
  image: string;
  isDetailed?: boolean;
  href?: string;
}

interface SeeMoreProjectsProps {
  projects?: ProjectCard[];
  title?: string;
}

const SeeMoreProjects = ({
  projects,
  title = "See More Projects",
}: SeeMoreProjectsProps) => {
  const router = useRouter();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const defaultProjects: ProjectCard[] = [
    {
      id: 1,
      title: "Commercial",
      location: "Gulshan, Dhaka",
      duration: "6-12 Weeks",
      aesthetics: "All Aesthetics",
      description:
        "Industrial chic meets contemporary comfort in this thoughtfully designed urban loft.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop",
    },
    {
      id: 2,
      title: "Renovation",
      location: "Dhanmondi, Dhaka",
      duration: "4-8 Weeks",
      aesthetics: "Modern Classic",
      description:
        "Transform your space with our expert renovation services combining modern design with classic elegance.",
      image: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=600&h=600&fit=crop",
    },
    {
      id: 3,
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
      title: "Urban Planning",
      location: "Banani, Dhaka",
      duration: "12-18 Weeks",
      aesthetics: "Sustainable Design",
      description:
        "Comprehensive urban planning solutions for sustainable and livable communities.",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=600&fit=crop",
    },
    {
      id: 5,
      title: "Interior",
      location: "Uttara, Dhaka",
      duration: "8-14 Weeks",
      aesthetics: "Luxury Contemporary",
      description:
        "Elegant interior design featuring premium materials and sophisticated color palettes.",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=600&fit=crop",
    },
  ];

  const projectList = projects || defaultProjects;

  // Check scroll position and update button states
  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  // Handle scroll events
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      checkScrollButtons();
      container.addEventListener("scroll", checkScrollButtons);
      window.addEventListener("resize", checkScrollButtons);
      return () => {
        container.removeEventListener("scroll", checkScrollButtons);
        window.removeEventListener("resize", checkScrollButtons);
      };
    }
  }, [projectList]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 318 + 16; // card width + gap
      scrollContainerRef.current.scrollBy({
        left: -cardWidth,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 318 + 16; // card width + gap
      scrollContainerRef.current.scrollBy({
        left: cardWidth,
        behavior: "smooth",
      });
    }
  };

  const handleCardClick = (project: ProjectCard) => {
    if (project.href) {
      router.push(project.href);
    }
  };

  return (
    <section className="w-full bg-white py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Section Title */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12">
          {title}
        </h2>

        {/* Horizontal Scrollable Cards Container */}
        <div className="relative">
          {/* Left Arrow Button */}
          {canScrollLeft && (
            <button
              onClick={scrollLeft}
              className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-2 sm:p-3 transition-all duration-200 hover:scale-110"
              aria-label="Scroll left"
            >
              <svg
                width="20"
                height="20"
                className="sm:w-6 sm:h-6"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 18L9 12L15 6"
                  stroke="#1F2937"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          {/* Right Arrow Button */}
          {canScrollRight && (
            <button
              onClick={scrollRight}
              className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-2 sm:p-3 transition-all duration-200 hover:scale-110"
              aria-label="Scroll right"
            >
              <svg
                width="20"
                height="20"
                className="sm:w-6 sm:h-6"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 18L15 12L9 6"
                  stroke="#1F2937"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          <div
            ref={scrollContainerRef}
            className="overflow-x-auto scrollbar-hide pb-4 scroll-smooth snap-x snap-mandatory px-8 sm:px-12 md:px-16"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <div className="flex gap-3 sm:gap-4 md:gap-6 lg:gap-8 items-stretch min-w-max">
              {projectList.map((project) => {
                const imageUrl = project.image ? getImageUrl(project.image) : "";
                return (
                  <div
                    key={project.id}
                    onClick={() => handleCardClick(project)}
                    className="w-[280px] h-[270px] sm:w-[300px] sm:h-[290px] md:w-[318px] md:h-[307px] shrink-0 relative group overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105"
                  >
                    {/* Background Image */}
                    <div className="relative w-full h-full">
                      {imageUrl ? (
                        <Image
                          src={imageUrl}
                          alt={project.title}
                          fill
                          className="object-cover"
                          sizes="318px"
                          unoptimized={shouldUnoptimizeImage(imageUrl)}
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                          <svg
                            className="w-12 h-12 text-gray-400"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <polyline points="21 15 16 10 5 21" />
                          </svg>
                        </div>
                      )}
                      {/* Dark Overlay - changes on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/20 to-black/10 group-hover:from-black/20 group-hover:via-black/15 group-hover:to-black/5 transition-all duration-300" />
                    </div>

                    {/* Default Content - Centered Title */}
                    <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-4 transition-opacity duration-300 group-hover:opacity-0">
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-center px-2">
                        {project.title}
                      </h3>
                    </div>

                    {/* Hover Content - Detailed Information */}
                    <div className="absolute inset-0 flex flex-col justify-between p-3 sm:p-4 md:p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {/* Top Content */}
                      <div>
                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1 sm:mb-2">
                          {project.title}
                        </h3>
                        {project.location && (
                          <p className="text-xs sm:text-sm text-white/90 mb-2 sm:mb-3 md:mb-4">
                            {project.location}
                          </p>
                        )}

                        {/* Project Details with Icons */}
                        <div className="flex flex-col gap-2 mb-4">
                          {project.duration && (
                            <div className="flex items-center gap-2 text-white text-xs">
                              {/* Clock Icon */}
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="shrink-0"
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
                          )}
                          {project.aesthetics && (
                            <div className="flex items-center gap-2 text-white text-xs">
                              {/* Paint Palette Icon */}
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="shrink-0"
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
                          )}
                        </div>

                        {/* Description */}
                        {project.description && (
                          <p className="text-xs text-white/90 leading-relaxed mb-4 line-clamp-3">
                            {project.description}
                          </p>
                        )}
                      </div>

                      {/* Bottom Button */}
                      <div>
                        <button className="bg-[#3DB246] hover:bg-[#16a34a] text-white rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-200 flex items-center gap-2 cursor-pointer">
                          Learn More
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M6.875 3.125L16.25 3.125C16.4158 3.125 16.5747 3.19085 16.6919 3.30806C16.8092 3.42527 16.875 3.58424 16.875 3.75V13.125C16.875 13.4702 16.5952 13.75 16.25 13.75C15.9048 13.75 15.625 13.4702 15.625 13.125V5.25888L4.19194 16.6919C3.94786 16.936 3.55214 16.936 3.30806 16.6919C3.06398 16.4479 3.06398 16.0521 3.30806 15.8081L14.7411 4.375L6.875 4.375C6.52982 4.375 6.25 4.09518 6.25 3.75C6.25 3.40482 6.52982 3.125 6.875 3.125Z"
                              fill="white"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default SeeMoreProjects;

