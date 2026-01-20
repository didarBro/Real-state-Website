"use client";

import React from "react";
import Image from "next/image";

const OurStory = () => {
  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-24">
      <div className="container mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Side - Content */}
          <div className="order-2 lg:order-1">
            {/* Our Story Label */}
            <div className="mb-6">
              <span className="text-[#4CAF50] text-sm font-semibold tracking-wide">
                Our Story
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-6 leading-tight">
              Building Dreams, Creating Legacies
            </h2>

            {/* Description Text */}
            <div className="space-y-4 text-[#6B7280] text-sm sm:text-base leading-relaxed">
              <p>
                At Ecowave Consultant Studio, we believe great design goes
                beyond appearance it shapes experiences, reflects individuality,
                and improves the way people live and work. With over 14 years of
                experience in the interior design industry, we have developed a
                deep understanding of how to balance creativity, functionality,
                and purpose in every space we create.
              </p>

              <p>
                Our journey began in 2009, driven by a passion for thoughtful
                design and meaningful spaces. In 2012, Ecowave was officially
                established as a professional interior design consultancy. Since
                then, we have successfully delivered a wide range of
                residential, corporate, and private office projects, each
                tailored to meet the unique needs of our clients.
              </p>

              <p>
                We believe that good design is good business for us and for our
                clients. Our commitment to quality, sustainability, and client
                satisfaction guides every project we undertake. By focusing on
                smart space optimization, eco-conscious solutions, and attention
                to detail, we create environments that not only serve their
                purpose but also positively impact the people and communities
                around them.
              </p>
            </div>
          </div>

          {/* Right Side - Image with Overlay */}
          <div className="relative order-1 lg:order-2 h-[400px] sm:h-[500px] lg:h-[600px]">
            {/* Main Building Image */}
            <div className="relative w-full h-full rounded-lg overflow-hidden">
              <Image
                src="/images/about/about1.png"
                alt="EcoWave Building"
                fill
                className="object-cover"
              />

              {/* Overlay Card */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-8">
                {/* Logo Image */}
                <div className="mb-4 relative w-32 h-12">
                  <Image
                    src="/images/logo/logo.png"
                    alt="EcoWave Logo"
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Overlay Text */}
                {/* <h3 className="text-white text-2xl sm:text-3xl font-bold text-center">
                  Lorem Ipsum
                </h3> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
