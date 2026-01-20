import React from "react";
import Image from "next/image";
import { getImageUrl, shouldUnoptimizeImage } from "@/lib/utils/image";

// --- Types ---
interface Philosophy {
  sectionLabel: string;
  title: string;
  description: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
}

interface ProjectShowCaseProps {
  philosophy?: Philosophy;
  projects?: Project[];
}

const ProjectShowCase = ({
  philosophy,
  projects,
}: ProjectShowCaseProps = {}) => {
  const defaultPhilosophy: Philosophy = {
    sectionLabel: "Design Philosophy",
    title: "Creating Spaces That Inspire",
    description:
      "Lorem ipsum dolor sit amet consectetur. Venenatis sit odio non nulla feugiat et vulputate interdum. Tellus pulvinar scelerisque odio vitae tempor ullamcorper et nulla.",
  };

  const philosophyData = philosophy || defaultPhilosophy;
  const projectsData = projects && projects.length > 0 ? projects : [];

  return (
    <section className="bg-[#111111] text-white py-4 md:py-16 px-4 md:px-12 lg:px-24 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* --- Header Section --- */}
        <div className="mb-16 max-w-2xl">
          <span className="text-[#3DB246] font-semibold tracking-wide text-[16px] block mb-4">
            {philosophyData.sectionLabel}
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold mb-6">
            {philosophyData.title}
          </h2>
          <p className="text-[#999999] leading-relaxed md:text-[18px] text-base">
            {philosophyData.description}
          </p>
        </div>

        {/* --- Projects Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {projectsData.map((project, index) => {
            const isTextTop = index % 2 !== 0;
            const imageUrl = project.image ? getImageUrl(project.image) : null;

            return (
              <div key={project.id} className="flex flex-col h-full">
                <div
                  className={`flex flex-col w-full ${
                    isTextTop ? "flex-col-reverse" : "flex-col"
                  }`}
                >
                  <div className="relative w-full h-64 md:h-80 overflow-hidden shrink-0 bg-gray-800">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-500"
                        unoptimized={shouldUnoptimizeImage(imageUrl)}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-800 text-gray-500">
                        <span className="text-sm">No Image</span>
                      </div>
                    )}
                  </div>

                  <div className="bg-white text-black h-full md:h-58 p-6 md:p-10 flex flex-col justify-center space-y-4 overflow-hidden">
                    <h3 className="text-xl md:text-2xl font-bold truncate">
                      {project.title}
                    </h3>

                    <p className="text-[#98989A] font-medium text-[16px] leading-relaxed line-clamp-4">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectShowCase;
