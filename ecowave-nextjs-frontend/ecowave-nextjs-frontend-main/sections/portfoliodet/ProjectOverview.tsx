import React from 'react';

interface ProjectOverviewProps {
  title?: string;
  description: string;
}

const ProjectOverview = ({ 
  title = "Project Overview",
  description 
}: ProjectOverviewProps) => {
  return (
    <section className="py-6 sm:py-8 md:py-10 lg:py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="w-full mx-auto border-2 border-gray-200 rounded-lg sm:rounded-[10px] p-4 sm:p-6 md:p-8 lg:p-10 opacity-100 flex flex-col gap-4 sm:gap-6 md:gap-8 lg:gap-10">
          {/* Title */}
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-black">
            {title}
          </h2>
          
          {/* Description */}
          <p className="text-gray-600 text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProjectOverview;

