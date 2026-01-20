"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/ui";
import { getImageUrl, shouldUnoptimizeImage } from "@/lib/utils/image";
import type { ServiceDetail } from "@/types/api";

// Default icon SVG component
const DefaultIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M14.1834 18H12L7.5 15.5198L2.00439 17.5409L3.50534 20.5128L7.04165 19.0364C10.35 21.0121 12.3636 22 13.0826 22C13.8015 22 16.774 20.6667 22 18"
      stroke="black"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.4962 13.4939C14.4962 12.0485 14.4962 11.2701 14.4962 11.1586C15.0462 10.9305 15.7675 10.5965 16.182 10.182C16.9963 9.36765 17.5 8.24265 17.5 7C17.5 4.51472 15.4853 2.5 13 2.5C10.5147 2.5 8.5 4.51472 8.5 7C8.5 8.24265 9.0037 9.36765 9.818 10.182C10.2325 10.5965 10.95 10.9305 11.5 11.1586C11.5028 11.3263 11.5028 12.1047 11.5 13.4939H14.4962Z"
      fill="#3DB246"
      stroke="black"
      strokeLinejoin="round"
    />
    <path d="M6 10.5L6.5 10" stroke="black" strokeLinecap="round" />
    <path d="M20 10.5L19.5 10" stroke="black" strokeLinecap="round" />
    <path d="M7.5 2.5L7 2" stroke="black" strokeLinecap="round" />
    <path d="M18.5 2.5L19 2" stroke="black" strokeLinecap="round" />
    <path d="M20.5 6H20" stroke="black" strokeLinecap="round" />
    <path d="M6 6H5.5" stroke="black" strokeLinecap="round" />
  </svg>
);

// Type for designPattern from ServiceDetail
type DesignPattern = NonNullable<ServiceDetail["designPattern"]>;

const DesignProcess = ({
  designPattern,
}: {
  designPattern?: DesignPattern;
}) => {
  // Hardcoded section title and description
  const sectionTitle = "Our Design Process";
  const sectionDescription =
    "Looking at its layout. The point of using very perfectly is that it has a more-or-less normal distribution of letters, as opposed.";

  // Map backend steps to UI format
  const processSteps =
    designPattern?.patterns && designPattern.patterns.length > 0
      ? designPattern.patterns.map((step, index) => {
          // Handle optional properties that might come from backend but aren't in type
          const stepData = step as typeof step & {
            number?: string;
            icon?: string;
            timeline?: string;
          };
          const stepNumber =
            stepData.number || String(index + 1).padStart(2, "0");
          const iconUrl = stepData.icon ? getImageUrl(stepData.icon) : null;

          return {
            number: stepNumber,
            icon: iconUrl ? (
              <Image
                src={iconUrl}
                alt={step.title}
                width={20}
                height={20}
                className="w-5 h-5"
                unoptimized={shouldUnoptimizeImage(iconUrl)}
              />
            ) : (
              <DefaultIcon />
            ),
            title: step.title,
            description: step.description,
            timeline: stepData.timeline || step.duration || `Week ${index + 1}`,
          };
        })
      : [];

  // Extract images from backend or use defaults
  const topImage = designPattern?.images?.[0]
    ? getImageUrl(designPattern.images[0])
    : "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=800&fit=crop";
  const bottomImage = designPattern?.images?.[1]
    ? getImageUrl(designPattern.images[1])
    : "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=800&fit=crop";

  // Extract client stats from backend or use defaults
  const clientCount = designPattern?.clientCount || "40K +";
  const defaultProfileImages = [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  ];

  return (
    <section className="w-full mt-12 sm:mt-16 md:mt-20 lg:mt-24 bg-white py-8 sm:py-12 md:py-16 lg:py-20 container mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
      <div>
        {/* Header Section */}
        <SectionHeading
          title={sectionTitle}
          description={sectionDescription}
          alignment="center"
          textColor="black"
          maxWidth="max-w-3xl"
        />

        {/* Main Content - Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-16 xl:gap-24 items-stretch">
          {/* Left Side - Images with Overlay Card */}
          <div className="relative h-full min-h-[400px] sm:min-h-[500px] lg:min-h-0">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 h-full">
              {/* Top Image with Overlay Card - Takes 1 column on desktop, full width on mobile */}
              <div className="relative col-span-1 sm:col-span-1 w-full h-[250px] sm:h-4/5 lg:h-4/5 rounded-xl sm:rounded-2xl overflow-hidden">
                <Image
                  src={topImage}
                  alt="Team meeting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 33vw"
                  unoptimized={shouldUnoptimizeImage(topImage)}
                />
              </div>
              {/* Overlay Card - Bottom Left */}
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 lg:bottom-6 lg:left-4 bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-2xl flex items-center gap-2 sm:gap-3 md:gap-4 min-w-[140px] sm:min-w-[180px] md:min-w-[200px] lg:min-w-56 z-10">
                {/* Profile Pictures */}
                <div className="flex -space-x-1 sm:-space-x-2">
                  {defaultProfileImages.slice(0, 3).map((img, idx) => (
                    <div
                      key={idx}
                      className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full border-2 border-white overflow-hidden"
                    >
                      <Image
                        src={img}
                        alt={`Client ${idx + 1}`}
                        width={40}
                        height={40}
                        className="object-cover"
                        unoptimized={shouldUnoptimizeImage(img)}
                      />
                    </div>
                  ))}
                </div>

                {/* Text Content */}
                <div>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-[#3DB246]">
                    {clientCount}+
                  </p>
                  <p className="text-xs sm:text-sm text-gray-900 font-bold">
                    clients
                  </p>
                </div>
              </div>

              {/* Bottom Image - Takes 2 columns on desktop, full width on mobile */}
              <div className="relative col-span-1 sm:col-span-2 w-full h-[300px] sm:h-full rounded-xl sm:rounded-2xl overflow-hidden">
                <Image
                  src={bottomImage}
                  alt="Planning session"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 50vw"
                  unoptimized={shouldUnoptimizeImage(bottomImage)}
                />
              </div>
            </div>
          </div>

          {/* Right Side - Process Steps */}
          <div className="flex flex-col gap-4 sm:gap-5 md:gap-6 mt-6 lg:mt-0">
            {processSteps.map((step, index) => {
              const isOdd = index % 2 === 1; // 1, 3 (02, 04) - number on right

              return (
                <div
                  key={index}
                  className={`flex gap-3 sm:gap-4 md:gap-5 lg:gap-6 ${
                    isOdd ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Large Number */}
                  <div className="flex-shrink-0 content-center hidden sm:block">
                    <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gray-300 leading-none block">
                      {step.number}
                    </span>
                  </div>

                  {/* Step Card */}
                  <div className="flex-1 border border-gray-300 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 bg-white">
                    <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
                      {/* Icon Circle */}
                      <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                        <div className="text-[#4CAF50] scale-75 sm:scale-90 md:scale-100">
                          {step.icon}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 sm:hidden mb-2">
                          <span className="text-2xl font-light text-gray-300 leading-none">
                            {step.number}
                          </span>
                        </div>
                        <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-800 mb-1 sm:mb-2">
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-400 mb-2 sm:mb-3 leading-relaxed">
                          {step.description}
                        </p>
                        <p className="text-xs sm:text-sm font-medium text-[#4CAF50]">
                          {step.timeline}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignProcess;
