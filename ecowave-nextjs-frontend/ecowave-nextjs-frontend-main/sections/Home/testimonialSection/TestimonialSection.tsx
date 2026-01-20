"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { SectionHeading, Loading } from "@/components/ui";
import MobileTestimonialCard from "./MobileTestimonialCard";
import { getClients } from "@/lib/api/services";
import { getImageUrl, shouldUnoptimizeImage } from "@/lib/utils/image";
import type { Client, Testimonial } from "@/types/api";

type Breakpoint = "mobile" | "tablet" | "desktop";

interface TestimonialSectionProps {
  initialClients?: Client[]; // Optional: if provided from Server Component, use it
}

// Helper function to map Client data to Testimonial format
// Maps backend Client fields to frontend Testimonial format
const mapClientsToTestimonials = (clients: Client[]): Testimonial[] => {
  return (
    clients?.map((client: Client) => ({
      // Direct mapping from backend Client to frontend Testimonial
      id: client.id, // Backend: id
      rating: client.rating, // Backend: rating
      headline: client.title, // Backend: title → Frontend: headline
      text: client.description, // Backend: description → Frontend: text
      name: client.authorName, // Backend: authorName → Frontend: name
      title: client.authorRole, // Backend: authorRole → Frontend: title
      image: getImageUrl(client.authorImage), // Backend: authorImage → Frontend: image (with URL conversion)
    })) || []
  );
};

const TestimonialSection = ({
  initialClients,
}: TestimonialSectionProps = {}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [breakpoint, setBreakpoint] = useState<Breakpoint>("desktop");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const prevIndexRef = useRef(0);

  // Map clients to testimonials if provided, otherwise empty array
  const initialTestimonials = initialClients
    ? mapClientsToTestimonials(initialClients)
    : [];

  const [testimonials, setTestimonials] =
    useState<Testimonial[]>(initialTestimonials);
  const [loading, setLoading] = useState(
    !initialClients || initialClients.length === 0
  ); // If props provided, no loading needed
  const hasFetchedRef = useRef(false);

  // Fetch clients/testimonials from API (only if not provided as props)
  useEffect(() => {
    // If clients already provided from Server Component, skip fetching
    if (initialClients && initialClients.length > 0) {
      hasFetchedRef.current = true;
      return;
    }

    // Prevent multiple fetches
    if (hasFetchedRef.current) {
      return;
    }

    const fetchTestimonials = async () => {
      try {
        hasFetchedRef.current = true;
        setLoading(true);
        const clients = await getClients();

        // Map backend Client data to frontend Testimonial format
        const mappedTestimonials = mapClientsToTestimonials(clients);

        setTestimonials(mappedTestimonials);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
        setTestimonials([]); // Set empty array on error
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, [initialClients]);

  // Breakpoint detection
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setBreakpoint("mobile");
      } else if (width >= 640 && width < 1024) {
        setBreakpoint("tablet");
      } else {
        setBreakpoint("desktop");
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-slide functionality (only when testimonials are loaded)
  useEffect(() => {
    if (testimonials.length === 0) return;

    const interval = setInterval(() => {
      if (!isTransitioning) {
        setCurrentIndex((prevIndex) => {
          prevIndexRef.current = prevIndex;
          setIsTransitioning(true);
          setTimeout(() => setIsTransitioning(false), 700);
          return (prevIndex + 1) % testimonials.length;
        });
      }
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [testimonials.length, isTransitioning]);

  const goToPrevious = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prevIndex) => {
      prevIndexRef.current = prevIndex;
      return (prevIndex - 1 + testimonials.length) % testimonials.length;
    });
    setTimeout(() => setIsTransitioning(false), 700);
  };

  const goToNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prevIndex) => {
      prevIndexRef.current = prevIndex;
      return (prevIndex + 1) % testimonials.length;
    });
    setTimeout(() => setIsTransitioning(false), 700);
  };

  // Card style configurations based on breakpoint
  const getCardStyles = (isCenter: boolean) => {
    const baseStyles = {
      mobile: {
        container: "w-mx-auto h-auto min-h-[450px]",
        card: "bg-[#1a1a1a] rounded-lg p-6 h-full flex flex-col justify-between text-white text-center",
        stars: "w-6 h-6 bg-[#262626] rounded-full p-1",
        starsGap: "gap-3",
        headline: "text-lg font-medium mb-3",
        text: "text-xs mb-4 leading-relaxed",
        image: "w-10 h-10",
        name: "text-sm",
        title: "text-xs",
        showSideCards: false,
        transformOffset: 0,
        cardGap: 0,
        margin: "",
        opacity: "opacity-100",
        scale: "scale-100",
      },
      tablet: {
        container: isCenter
          ? "w-[500px] h-[400px] z-10"
          : "w-[400px] h-[350px] z-0",
        card: "bg-[#1a1a1a] rounded-lg p-6 sm:p-8 h-full flex flex-col justify-between text-white text-center",
        stars: "w-7 h-7 bg-[#262626] rounded-full p-1",
        starsGap: "gap-4",
        headline: "text-xl font-medium mb-3",
        text: "text-sm mb-5 leading-relaxed",
        image: "w-12 h-12",
        name: "text-base",
        title: "text-sm",
        showSideCards: true,
        transformOffset: 250,
        cardGap: 520,
        margin: "",
        // Opacity and scale for tablet
        opacity: isCenter ? "opacity-100" : "opacity-50",
        scale: isCenter ? "scale-100" : "scale-90",
      },
      desktop: {
        container: isCenter ? "w-[720px] h-96 z-10" : "w-[592px] h-80 z-0",
        card: "bg-[#1a1a1a] rounded-lg p-8 sm:p-10 h-full flex flex-col justify-between text-white text-center",
        stars: "w-9 h-9 bg-[#262626] rounded-full p-1.5",
        starsGap: "gap-6",
        headline: "text-xl sm:text-2xl font-medium mb-4",
        text: "text-sm mb-6 leading-relaxed",
        image: "w-12 h-12 sm:w-16 sm:h-16",
        name: "text-base sm:text-lg",
        title: "text-sm sm:text-base",
        showSideCards: true,
        transformOffset: 160,
        cardGap: 880,
        margin: "",
        // Opacity and scale for desktop
        opacity: isCenter ? "opacity-100" : "opacity-50",
        scale: isCenter ? "scale-100" : "scale-",
      },
    };

    return baseStyles[breakpoint];
  };

  const renderStars = (rating: number, starSize: string, starGap: string) => {
    return (
      <div className={`flex ${starGap} justify-center`}>
        {Array.from({ length: 5 }, (_, index) => (
          <svg
            key={index}
            className={`${starSize} bg-[#262626] rounded-full`}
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
    <section className="py-8  sm:py-12 md:py-16 lg:py-20 bg-white px-4 md:px-10 container mx-auto">
      <div>
        {/* Header Section */}
        <SectionHeading
          className="mb-1 sm:mb-1 md:mb-2"
          title="What Our Clients Say"
          description="Looking at its layout. The point of using very perfectly is that it has a more-or-less normal distribution of letters, as opposed"
          alignment="center"
          textColor="black"
          maxWidth="max-w-2xl"
          descriptionClassName="px-4"
        />

        {/* Testimonial Carousel */}
        {loading ? (
          <Loading
            variant="spinner"
            size="lg"
            type="container"
            text="Loading testimonials..."
            minHeight="400px"
          />
        ) : testimonials.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-gray-500">No testimonials available</div>
          </div>
        ) : (
          <div
            className={`relative w-full  ${
              breakpoint === "mobile" ? "overflow-hidden" : "overflow-visible"
            }`}
          >
            {/* Mobile View */}
            {breakpoint === "mobile" ? (
              <div className="relative min-h-[550px] sm:min-h-[500px] flex items-center justify-center py-4">
                {testimonials.map((testimonial, index) => (
                  <MobileTestimonialCard
                    key={`${testimonial.id}-${index}`}
                    testimonial={testimonial}
                    isActive={index === currentIndex}
                  />
                ))}
              </div>
            ) : (
              /* Tablet & Desktop View - 3 Card Layout */
              <div
                className="relative  flex items-center justify-center overflow-visible"
                style={{
                  height: breakpoint === "tablet" ? "400px" : "441px",
                }}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  {testimonials.map((testimonial, index) => {
                    // Calculate relative position
                    const diff =
                      (index - currentIndex + testimonials.length) %
                      testimonials.length;
                    const isCenter = index === currentIndex;
                    const isLeft = diff === testimonials.length - 1;
                    const isRight = diff === 1;

                    // Only render visible cards (left, center, right)
                    if (!isCenter && !isLeft && !isRight) {
                      return null;
                    }

                    const styles = getCardStyles(isCenter);

                    // Calculate position offsets for side cards
                    let translateX = 0;
                    const centerCardWidth = breakpoint === "tablet" ? 500 : 720;
                    const sideCardWidth = breakpoint === "tablet" ? 400 : 592;
                    // Gap between center card edge and side card edge (same for both sides)
                    const gap = breakpoint === "tablet" ? 50 : 70;

                    // Calculate the distance from center to side card center
                    // This ensures equal gap on both left and right sides
                    const distanceFromCenter =
                      centerCardWidth / 2 + gap + sideCardWidth / 2;

                    if (isLeft) {
                      // Left card: position to the left (negative direction)
                      translateX = -distanceFromCenter;
                    } else if (isRight) {
                      // Right card: position to the right (positive direction)
                      translateX = distanceFromCenter;
                    }
                    // Center card: translateX = 0 (already centered at 50%)

                    return (
                      <div
                        key={`${testimonial.id}-${index}`}
                        className={`absolute shrink-0 transition-all duration-700 ease-in-out ${styles.container} ${styles.opacity} ${styles.scale}`}
                        style={{
                          left: "50%",
                          transform: `translateX(${translateX}px) translateX(-50%)`,
                          zIndex: isCenter ? 10 : 0,
                        }}
                      >
                        <div className={styles.card}>
                          {/* Stars Rating */}
                          {renderStars(
                            testimonial.rating,
                            styles.stars,
                            styles.starsGap
                          )}

                          <div>
                            {/* Headline */}
                            <h3 className={`${styles.headline} text-center`}>
                              {testimonial.headline}
                            </h3>

                            {/* Testimonial Text */}
                            <div>
                              <p
                                className={`${styles.text} text-[#FFFFFF] grow text-center`}
                              >
                                {testimonial.text}
                              </p>
                            </div>

                            {/* Client Info */}
                            <div className="flex flex-col items-center">
                              <div
                                className={`relative ${styles.image} rounded-full overflow-hidden mb-2 sm:mb-3 border border-white/20`}
                              >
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
                                      className="w-6 h-6 text-gray-400"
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
                              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center">
                                <p className={`font-medium ${styles.name}`}>
                                  {testimonial.name}
                                </p>
                                <span className="w-1 h-1 bg-[#999999] rounded-full">
                                  .
                                </span>
                                <p
                                  className={`${styles.title} mt-1 text-gray-400`}
                                >
                                  {testimonial.title}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-center items-center gap-3 sm:gap-4  mt-1">
              <button
                onClick={goToPrevious}
                className={`${
                  breakpoint === "mobile" || breakpoint === "tablet"
                    ? "w-10 h-10"
                    : "w-12 h-12 sm:w-14 sm:h-14"
                } rounded-full bg-white border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors group cursor-pointer`}
                aria-label="Previous testimonial"
              >
                <svg
                  width={
                    breakpoint === "mobile" || breakpoint === "tablet"
                      ? "24"
                      : "30"
                  }
                  height={
                    breakpoint === "mobile" || breakpoint === "tablet"
                      ? "24"
                      : "30"
                  }
                  viewBox="0 0 30 30"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M25.5 15C25.5 15.6213 24.9963 16.125 24.375 16.125L8.41812 16.125L14.6547 22.0641C15.1026 22.4947 15.1166 23.2069 14.6859 23.6548C14.2553 24.1026 13.5431 24.1166 13.0953 23.6859L4.84525 15.8109C4.62466 15.5988 4.5 15.306 4.5 15C4.5 14.694 4.62466 14.4012 4.84525 14.1891L13.0953 6.31406C13.5431 5.88342 14.2553 5.89739 14.6859 6.34525C15.1166 6.79312 15.1026 7.5053 14.6547 7.93594L8.41812 13.875L24.375 13.875C24.9963 13.875 25.5 14.3787 25.5 15Z"
                    fill="#808080"
                    className="group-hover:fill-white transition-colors"
                  />
                </svg>
              </button>

              <button
                onClick={goToNext}
                className={`${
                  breakpoint === "mobile" || breakpoint === "tablet"
                    ? "w-10 h-10"
                    : "w-12 h-12 sm:w-14 sm:h-14"
                } rounded-full bg-white border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors group cursor-pointer`}
                aria-label="Next testimonial"
              >
                <svg
                  width={
                    breakpoint === "mobile" || breakpoint === "tablet"
                      ? "24"
                      : "30"
                  }
                  height={
                    breakpoint === "mobile" || breakpoint === "tablet"
                      ? "24"
                      : "30"
                  }
                  viewBox="0 0 30 30"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M4.5 15C4.5 14.3787 5.00368 13.875 5.625 13.875L21.5819 13.875L15.3453 7.93593C14.8974 7.50529 14.8834 6.79312 15.3141 6.34525C15.7447 5.89738 16.4569 5.88342 16.9047 6.31406L25.1547 14.1891C25.3753 14.4012 25.5 14.694 25.5 15C25.5 15.306 25.3753 15.5988 25.1547 15.8109L16.9047 23.6859C16.4569 24.1166 15.7447 24.1026 15.3141 23.6547C14.8834 23.2069 14.8974 22.4947 15.3453 22.0641L21.5819 16.125L5.625 16.125C5.00368 16.125 4.5 15.6213 4.5 15Z"
                    fill="#808080"
                    className="group-hover:fill-white transition-colors"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialSection;
