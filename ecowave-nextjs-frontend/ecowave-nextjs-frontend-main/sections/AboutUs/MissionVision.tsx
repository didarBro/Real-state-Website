"use client";

import React from "react";

const MissionVision = () => {
  const cards = [
    {
      id: 1,
      title: "Our Mission",
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="12" cy="12" r="10" stroke="#4CAF50" strokeWidth="2" />
          <circle cx="12" cy="12" r="6" stroke="#4CAF50" strokeWidth="2" />
          <circle cx="12" cy="12" r="2" fill="#4CAF50" />
        </svg>
      ),
      description:
        "Our mission is to deliver exceptional interior design solutions that uplift spaces, prioritize sustainability, and exceed client expectations through clarity, creativity, and collaboration.",
    },
    {
      id: 2,
      title: "Our Vision",
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 5C7 5 2.73 8.11 1 12.5C2.73 16.89 7 20 12 20C17 20 21.27 16.89 23 12.5C21.27 8.11 17 5 12 5Z"
            stroke="#4CAF50"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12.5" r="3" stroke="#4CAF50" strokeWidth="2" />
        </svg>
      ),
      description:
        "We envision a built environment where beauty and sustainability coexist, creating spaces that are inspiring, efficient, and respectful of the planet for generations to come.",
    },
  ];

  return (
    <section className="w-full  py-12 sm:py-16 lg:py-24">
      <div className="container mx-auto px-4 md:px-10">
        {/* Cards Grid */}
        <div className="flex flex-col lg:flex-row justify-between items-center md:items-stretch gap-6 md:gap-20">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-white  p-10 sm:p-12 shadow-sm border-10 border-gray-200 hover:shadow-md transition-shadow duration-300 w-full md:w-[680px] h-auto md:h-[380px] flex flex-col"
              style={{ opacity: 1 }}
            >
              {/* Icon and Title */}
              <div className="flex items-center gap-3 mb-4">
                {/* Icon Circle */}
                <div className="w-10 h-10 rounded-full bg-[#4CAF50]/10 flex items-center justify-center shrink-0">
                  {card.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-gray-900">
                  {card.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-base leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
