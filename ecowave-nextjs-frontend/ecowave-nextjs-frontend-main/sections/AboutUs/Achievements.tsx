"use client";
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  {
    year: "2015",
    title: "Foundation",
    description:
      "EcoWave was founded with a vision to revolutionize architectural design through innovation and sustainability.",
  },
  {
    year: "2016",
    title: "First Major Award",
    description:
      "Received the National Architecture Excellence Award for the Riverside Community Center project.",
  },
  {
    year: "2017",
    title: "Industry Leadership",
    description:
      "EcoWave was founded with a vision to revolutionize architectural design through innovation and sustainability.",
  },
  {
    year: "2025",
    title: "Innovation",
    description:
      "Received the National Architecture Excellence Award for the Riverside Community Center project.",
  },
];

const Achievements = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Background FILL Animation (The Wave)
      // Animates the background color expanding from the center
      gsap.to(".bg-wave", {
        scale: 2.5,
        opacity: 0,
        duration: 3,
        stagger: {
          each: 1,
          repeat: -1,
        },
        ease: "power1.out",
      });

      // 2. Timeline Entrance Animations
      achievements.forEach((_, i) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: `.item-${i}`,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });

        tl.fromTo(
          `.badge-${i}`,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
        ).fromTo(
          `.card-${i}`,
          { x: i % 2 === 0 ? -60 : 60, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.3"
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen container mx-auto max-w-container  px-6  md:px-10  pt-5 bg-white">
      {/* Section Header */}
      <div className="mb-12">
        <p className="text-[#3DB246] font-semibold text-[16px] mb-4">
          OUR JOURNEY{" "}
        </p>
        <h2 className="text-4xl md:text-5xl font-semibold text-[#000000] mb-4">
          Milestones & Achievements{" "}
        </h2>
        <p className="text-[#999999] font-medium text-lg">
          A decade of innovation, growth, and architectural excellence that has
          shaped our journey.{" "}
        </p>
      </div>
      <section
        ref={containerRef}
        className="relative w-full py-5 overflow-hidden flex items-center justify-center "
      >
        {/* --- BACKGROUND LAYER --- */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {/* Animated Background Waves (The "Fill" animation) */}
          <div className="bg-wave absolute w-[300px] h-[300px] rounded-full bg-green-400/20 z-0" />
          <div className="bg-wave absolute w-[300px] h-[300px] rounded-full bg-green-300/15 z-0" />
          <div className="bg-wave absolute w-[300px] h-[300px] rounded-full bg-green-200/10 z-0" />

          {/* Static Circles (To match your image structure) */}
          <div className="absolute w-[286px] h-[286px] rounded-full bg-[#acddb3] border-2 border-[#3DB246]" />
          <div className="absolute w-[330px] h-[330px] md:w-[408px] md:h-[408px] rounded-full bg-[#c6e8cf] opacity-50 border-2 border-[#19D928]" />
          <div className="absolute hidden md:block w-[532px] h-[532px] rounded-full bg-[#f6fbf8] opacity-40 border-2 border-[#7BFF85]" />
          <div className="absolute hidden md:block  w-[636px] h-[636px] rounded-full bg-[#E8FBF0] opacity-30 border-2 border-[#7BFF85]" />
        </div>

        <div className="relative z-10 container mx-auto px-4 max-w-6xl">
          {/* Visible White Vertical Line */}
          <div className="absolute left-1/2 h-[80%] top-20 bottom-7 w-[4px] bg-white shadow-sm -translate-x-1/2 hidden md:block z-20" />

          <div className="flex flex-col space-y-[10px] md:space-y-0">
            {achievements.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`item-${index} flex flex-col md:flex-row items-center justify-center w-full relative`}
                >
                  {/* Center Year Badge */}
                  <div
                    className={`badge-${index} z-30 flex items-center justify-center w-[96px] h-[58px] bg-white border-2 border-[#EDEEF0] rounded-[20px] shadow-xl text-xl font-bold text-[#1E242C] md:absolute md:left-1/2 md:-translate-x-1/2`}
                  >
                    {item.year}
                  </div>

                  {/* Content Side (Alternating Left/Right) */}
                  <div
                    className={`w-full md:w-full lg:w-1/2 flex justify-center ${
                      isLeft
                        ? "md:justify-end md:pr-[140px] lg:pr-[100px]"
                        : "md:justify-start md:pl-[140px] lg:pl-[100px] md:order-last"
                    }`}
                  >
                    <div
                      className={`card-${index} bg-white p-8 rounded-[28px] shadow-2xl border-2 border-[#EDEEF0] max-w-[360px]`}
                    >
                      <h3 className="text-2xl font-bold text-[#1E242C] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[#64748B] text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Empty spacer for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Achievements;
