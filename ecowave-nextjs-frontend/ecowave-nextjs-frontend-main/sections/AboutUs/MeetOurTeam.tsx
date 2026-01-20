"use client";

import React from "react";
import Image from "next/image";

const MeetOurTeam = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Lead Architect",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop",
    },
    {
      id: 2,
      name: "Emily Chen",
      role: "Interior Designer",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop",
    },
    {
      id: 3,
      name: "Michael Rodriguez",
      role: "Project Manager",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
    },
    {
      id: 4,
      name: "Jessica Williams",
      role: "Sustainability Specialist",
      image:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=500&fit=crop",
    },
  ];

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-24">
      <div className="container mx-auto px-4 md:px-10">
        {/* Section Header */}
        <div className="mb-12 lg:mb-16">
          {/* Label */}
          <div className="mb-4">
            <span className="text-[#4CAF50] text-sm font-semibold tracking-wide uppercase">
              Meet The Team
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4 leading-tight">
            The Minds Behind Our Success
          </h2>

          {/* Description */}
          <p className="text-[#6B7280] text-base sm:text-lg max-w-3xl">
            Our talented team of architects, designers, and specialists brings
            diverse expertise and shared passion for creating exceptional
            spaces.
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member) => (
            <div key={member.id} className="group" style={{ opacity: 1 }}>
              {/* Image Container */}
              <div
                className="relative overflow-hidden bg-gray-100 border border-gray-200"
                style={{
                  width: "100%",
                  maxWidth: "285px",
                  height: "388px",
                  borderRadius: "12px",
                  borderWidth: "1px",
                }}
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Member Info (Optional - add if needed) */}
              {/* <div className="mt-4">
                                <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                                <p className="text-sm text-gray-600">{member.role}</p>
                            </div> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetOurTeam;
