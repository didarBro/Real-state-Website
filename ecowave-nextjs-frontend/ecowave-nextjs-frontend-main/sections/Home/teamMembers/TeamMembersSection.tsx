"use client";
import gsap from "gsap";
import React, { useLayoutEffect, useRef, useEffect, useState } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui";
import { getImageUrl, shouldUnoptimizeImage } from "@/lib/utils/image";
import { getTeamMembers } from "@/lib/api/services";
import type { TeamMember } from "@/types/api";
import "./TeamMembersSection.css";
import Link from "next/link";

interface TeamMemberUI {
  img: string;
  name: string;
  designation: string;
  description: string;
  facebook: string;
  linkedin: string;
}

const TeamMembersSection = ({
  TeamMembers: initialTeamMembers = [],
}: {
  TeamMembers?: TeamMember[];
}) => {
  const [teamMembersData, setTeamMembersData] =
    useState<TeamMember[]>(initialTeamMembers);
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    // If TeamMembers already provided, skip fetching
    if (initialTeamMembers && initialTeamMembers.length > 0) {
      hasFetchedRef.current = true;
      return;
    }

    // Prevent multiple fetches
    if (hasFetchedRef.current) {
      return;
    }

    const fetchTeamMembers = async () => {
      try {
        hasFetchedRef.current = true;
        const data = await getTeamMembers();
        setTeamMembersData(data);
      } catch (error) {
        console.error("Error fetching team members:", error);
      }
    };

    fetchTeamMembers();
  }, [initialTeamMembers]);
  const containerRef = useRef(null);
  const sliderWrapperRef = useRef<HTMLDivElement>(null);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  // Map backend TeamMember data to frontend TeamMemberUI format
  const teamMembers: TeamMemberUI[] =
    teamMembersData?.map((member: TeamMember) => ({
      img: getImageUrl(member.image), // Convert relative path to full URL
      name: member.employeeName, // Backend: employeeName → Frontend: name
      designation: member.designation, // Backend: designation → Frontend: designation
      description: member.shortDescription || "", // Backend: shortDescription → Frontend: description
      facebook: member.facebook || "",
      linkedin: member.linkedin || "",
    })) || [];

  // --- 1. GSAP Hover Animation Logic (Conditional) ---
  useLayoutEffect(() => {
    // Don't setup animations if no team members
    if (teamMembers.length === 0) return;

    const setupAnimations = () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray(".imgbody");
        // Responsive expanded height
        const isMobile = window.innerWidth < 640;
        const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;
        const EXPANDED_HEIGHT = isMobile ? 400 : isTablet ? 460 : 520;

        if (cards.length === 0) return;

        if (!sliderWrapperRef.current) return;

        const containerDisplay = gsap.getProperty(
          sliderWrapperRef.current.querySelector(".img_container"),
          "display"
        );
        const isGridMode = containerDisplay === "grid";

        // Get dynamic values based on the current layout (recalculate on resize)
        const firstCard = cards[0] as HTMLElement;
        const cardWidth = firstCard.offsetWidth;
      const cardGap = isGridMode ? 10 : 16;

        cards.forEach((card, i) => {
          const cardEl = card as HTMLElement;
          const img = cardEl.querySelector(".img");
          const textCard = cardEl.querySelector(".imgtext");
          if (!textCard) return;
          const textContent = textCard.querySelector(".text-content");

          // Clear any existing timeline
          const existingTl = (
            cardEl as HTMLElement & { __gsapTimeline?: gsap.core.Timeline }
          ).__gsapTimeline;
          if (existingTl) {
            existingTl.kill();
          }

          const tl = gsap.timeline({ 
            paused: true,
            onReverseComplete: () => {
              // Disable pointer events when animation fully reverses
              // But keep links clickable if text card is still visible
              if (textCard) {
                const opacity = gsap.getProperty(textCard, "opacity");
                if (opacity === 0) {
                  (textCard as HTMLElement).style.pointerEvents = "none";
                }
              }
            }
          });
          (
            cardEl as HTMLElement & { __gsapTimeline?: gsap.core.Timeline }
          ).__gsapTimeline = tl;

          if (isGridMode) {
            const translateDistance = cardWidth + cardGap;

            tl.to(
              [cardEl, img],
              {
                height: EXPANDED_HEIGHT,
                zIndex: 40,
                duration: 0.5,
                ease: "power3.out",
              },
              0
            );

            if (i === cards.length - 1) {
              tl.to(
                textCard,
                {
                  opacity: 1,
                  height: EXPANDED_HEIGHT,
                  width: translateDistance,
                  x: -translateDistance - 10, // Slide left
                  duration: 0.5,
                  ease: "power3.out",
                  onStart: () => {
                    (textCard as HTMLElement).style.pointerEvents = "auto";
                    // Ensure links are always clickable
                    const links = textCard.querySelectorAll("a");
                    links.forEach((link) => {
                      (link as HTMLElement).style.pointerEvents = "auto";
                      (link as HTMLElement).style.zIndex = "10";
                    });
                  },
                },
                0.1
              );
            } else {
              // ALL OTHER CARDS: Slides RIGHT
              tl.fromTo(
                textCard,
                { opacity: 0, x: 0 },
                {
                  opacity: 1,
                  height: EXPANDED_HEIGHT,
                  width: translateDistance,
                  x: translateDistance, // Slide right
                  duration: 0.5,
                  ease: "power3.out",
                  onStart: () => {
                    (textCard as HTMLElement).style.pointerEvents = "auto";
                    // Ensure links are always clickable
                    const links = textCard.querySelectorAll("a");
                    links.forEach((link) => {
                      (link as HTMLElement).style.pointerEvents = "auto";
                      (link as HTMLElement).style.zIndex = "10";
                    });
                  },
                },
                0.1
              );
            }

            // Fade in text content inside the sliding textCard (to avoid text appearing too early)
            tl.fromTo(
              textContent,
              { opacity: 0 },
              { opacity: 1, duration: 0.3 },
              0.2
            );
          }
          // --- SLIDER Mode Animation (SM: In-place Expansion/Fade) ---
          else {
            tl.to(
              [cardEl, img],
              {
                height: EXPANDED_HEIGHT,
                zIndex: 40,
                duration: 0.5,
                ease: "power3.out",
                transformOrigin: "top",
              },
              0
            )
              .to(
                textCard,
                {
                  opacity: 1,
                  height: EXPANDED_HEIGHT,
                  duration: 0.5,
                  ease: "power3.out",
                  onStart: () => {
                    (textCard as HTMLElement).style.pointerEvents = "auto";
                    // Ensure links are always clickable
                    const links = textCard.querySelectorAll("a");
                    links.forEach((link) => {
                      (link as HTMLElement).style.pointerEvents = "auto";
                      (link as HTMLElement).style.zIndex = "10";
                    });
                  },
                },
                0
              )
              .fromTo(
                textContent,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
                0.1
              );
          }

          // Event handlers
          const mouseEnterHandler = () => {
            tl.timeScale(1).play();
            // Enable pointer events on text card when hovered
            if (textCard) {
              (textCard as HTMLElement).style.pointerEvents = "auto";
            }
          };
          const mouseLeaveHandler = (e: MouseEvent) => {
            // Check if mouse is moving to the text card or any of its children (like social links)
            const relatedTarget = e.relatedTarget as HTMLElement;
            if (textCard && relatedTarget && (textCard as HTMLElement).contains(relatedTarget)) {
              return; // Don't reverse if moving to text card or its children
            }
            tl.timeScale(1.2).reverse();
            // Disable pointer events on text card when not hovered
            if (textCard) {
              (textCard as HTMLElement).style.pointerEvents = "none";
            }
          };

          // Text card hover handlers to keep card expanded
          const textCardEnterHandler = () => {
            tl.timeScale(1).play();
            if (textCard) {
              (textCard as HTMLElement).style.pointerEvents = "auto";
            }
          };
          const textCardLeaveHandler = (e: MouseEvent) => {
            // Check if mouse is moving back to the card
            const relatedTarget = e.relatedTarget as HTMLElement;
            if (cardEl.contains(relatedTarget)) {
              return; // Don't reverse if moving back to card
            }
            // Only reverse if mouse is truly leaving both card and text card
            tl.timeScale(1.2).reverse();
            if (textCard) {
              (textCard as HTMLElement).style.pointerEvents = "none";
            }
          };

          // Remove old listeners if they exist
          cardEl.removeEventListener("mouseenter", mouseEnterHandler);
          cardEl.removeEventListener("mouseleave", mouseLeaveHandler);
          if (textCard) {
            (textCard as HTMLElement).removeEventListener("mouseenter", textCardEnterHandler);
            (textCard as HTMLElement).removeEventListener("mouseleave", textCardLeaveHandler);
          }

          // Add new listeners
          cardEl.addEventListener("mouseenter", mouseEnterHandler);
          cardEl.addEventListener("mouseleave", mouseLeaveHandler);
          if (textCard) {
            (textCard as HTMLElement).addEventListener("mouseenter", textCardEnterHandler);
            (textCard as HTMLElement).addEventListener("mouseleave", textCardLeaveHandler);
          }
        });
      }, containerRef);

      return ctx;
    };

    let ctx = setupAnimations();

    // Recalculate on resize to fix alignment issues
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (ctx) ctx.revert();
        ctx = setupAnimations();
      }, 150);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (ctx) ctx.revert();
      clearTimeout(resizeTimeout);
    };
  }, [isSmallScreen, teamMembers.length]);

  // --- 2. Auto-Slide Logic and Mode Detection ---
  useEffect(() => {
    const checkScreenSize = () => {
      // Slider mode is active ONLY for small devices < 640px (mobile)
      const isCurrentSmallScreen = window.innerWidth < 640;
      setIsSmallScreen(isCurrentSmallScreen);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    let interval: NodeJS.Timeout | null = null;
    const wrapper = sliderWrapperRef.current;

    if (isSmallScreen && wrapper) {
      const container = wrapper.querySelector(".img_container") as HTMLElement;
      if (!container) return;

      const originalCards = container.querySelectorAll(".imgbody:not(.clone)");
      if (originalCards.length === 0) return;

      const firstCard = originalCards[0] as HTMLElement;
      const cardWidth = firstCard.offsetWidth;
      const gap = 16;
      const scrollAmount = cardWidth + gap;

      // Clone cards for infinite loop
      const cloneCards = Array.from(originalCards).map((card) => {
        const clone = card.cloneNode(true) as HTMLElement;
        clone.classList.add("clone");
        return clone;
      });

      cloneCards.forEach((clone) => container.appendChild(clone));

      // Function to scroll one card width
      const scrollNext = () => {
        if (!wrapper || !container) return;

        const currentScrollPosition = wrapper.scrollLeft;
        const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;

        if (currentScrollPosition >= maxScroll - 5) {
          // Check near end
          gsap.to(wrapper, { scrollLeft: 0, duration: 1, ease: "power2.out" });
        } else {
          const nextPosition = currentScrollPosition + scrollAmount;
          gsap.to(wrapper, {
            scrollLeft: nextPosition,
            duration: 1,
            ease: "power2.out",
          });
        }
      };

      interval = setInterval(scrollNext, 3000);
    } else if (interval) {
      clearInterval(interval);
      interval = null;
    }

    return () => {
      window.removeEventListener("resize", checkScreenSize);
      if (interval) {
        clearInterval(interval);
      }
      // Clean up cloned cards
      if (wrapper) {
        const container = wrapper.querySelector(".img_container");
        if (container) {
          const clones = container.querySelectorAll(".imgbody.clone");
          clones.forEach((clone) => clone.remove());
        }
      }
    };
  }, [isSmallScreen, teamMembers.length]);

  return (
    <section className="w-full bg-white py-8 sm:py-12 md:py-16 lg:py-20 px-4 md:px-10 container mx-auto">
      <div className="px-4 sm:px-6 lg:px-0">
        {/* Header Section */}
        <SectionHeading
          title="Meet Our Team Member"
          description="Looking of its layout. The point of using very perfectly is that it has a more-or-less normal distribution of letters, as opposed."
          alignment="left"
          textColor="black"
          maxWidth="max-w-3xl"
        />

        {/* Team Members Grid/Slider */}
        <div ref={containerRef}>
          <div ref={sliderWrapperRef} className="slider_wrapper">
            <div
              // Grid mode for LG/MD, Flex mode for SM (Slider)
              className={`img_container ${
                isSmallScreen ? "flex-mode" : "grid-mode"
              }`}
            >
              {teamMembers?.map((member, index) => (
                <div key={`${member.name}-${index}`} className="imgbody">
                  <Image
                    src={member.img}
                    alt={member.name}
                    width={365}
                    height={520}
                    className="img"
                    unoptimized={shouldUnoptimizeImage(member.img)}
                  />

                  <div className="imgtext">
                    <div className="text-content flex flex-col justify-between h-full">
                      <p>{member.description}</p>
                      <div>
                        <h2>{member.name}</h2>
                        <h3>{member.designation}</h3>
                        <div className="flex gap-2 mt-2" style={{ pointerEvents: "auto", zIndex: 10 }}>
                          {member.linkedin && (
                            <Link
                              href={member.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500 hover:bg-green-600 transition-colors"
                              style={{ pointerEvents: "auto", position: "relative", zIndex: 10 }}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                                  fill="white"
                                />
                              </svg>
                            </Link>
                          )}
                          {member.facebook && (
                            <Link
                              href={member.facebook}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500 hover:bg-green-600 transition-colors"
                              style={{ pointerEvents: "auto", position: "relative", zIndex: 10 }}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                                  fill="white"
                                />
                              </svg>
                            </Link>
                          )}
                        </div>
                        {/* Social Icons (SVGs omitted for brevity) */}
                        <div className="social-icons">{/* ... */}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamMembersSection;
