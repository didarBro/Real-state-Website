"use client";

import React from "react";
import { SectionHeading } from "@/components/ui";

const GetInTouch = () => {
  return (
    <section
      className="w-full bg-white"
      style={{
        maxWidth: "1440px",
        height: "335px",
        margin: "0 auto",
        opacity: 1,
        paddingTop: "80px",
        paddingRight: "20px",
        paddingBottom: "80px",
        paddingLeft: "20px",
      }}
    >
      <div className="flex flex-col items-center justify-center h-full">
        {/* Small Label */}
        <span className="text-[#4CAF50] text-sm font-semibold tracking-wide uppercase mb-4">
          Get In Touch
        </span>

        {/* Section Heading Component */}
        <SectionHeading
          title="Let's Create Something Extraordinary Together"
          description="We’re ready to help you start your interior design journey. Contact us to schedule a consultation and discover how Ecowave can elevate your space with purpose and style."
          alignment="center"
          textColor="black"
          className="mb-0"
        />
      </div>
    </section>
  );
};

export default GetInTouch;
