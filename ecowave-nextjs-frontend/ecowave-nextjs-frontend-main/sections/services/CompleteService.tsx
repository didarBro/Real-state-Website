import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";

// Backend stats structure
interface BackendStats {
  interiorProjects?: {
    count?: number;
    label: string;
    suffix: string;
  };
  designAwards?: {
    count?: number;
    label: string;
    suffix: string;
  };
  clientSatisfaction?: {
    percentage?: number;
    label: string;
    suffix: string;
  };
}

interface CompleteServiceProps {
  // Accept both backend structure and array format for backward compatibility
  stats?:
    | BackendStats
    | Array<{
        number: string;
        label: string;
      }>;
}

// Hardcoded title and description
const TITLE = "Complete Interior Design Solutions";
const DESCRIPTION =
  "Our interior design service blends aesthetics with functionality to create spaces that inspire and delight. From concept to completion, we craft interiors that tell your story, enhance your lifestyle, and elevate every moment spent within your space.";

const CompleteService = ({ stats }: CompleteServiceProps) => {
  // Transform backend stats object to array format
  const transformStats = (): Array<{ number: string; label: string }> => {
    if (!stats) return [];

    // If already an array, return as is
    if (Array.isArray(stats)) {
      return stats;
    }

    // Transform backend object structure to array
    const statsArray: Array<{ number: string; label: string }> = [];

    if (stats.interiorProjects) {
      const { count, label, suffix } = stats.interiorProjects;
      if (count !== undefined && label) {
        statsArray.push({
          number: `${count}${suffix || ""}`,
          label,
        });
      }
    }

    if (stats.designAwards) {
      const { count, label, suffix } = stats.designAwards;
      if (count !== undefined && label) {
        statsArray.push({
          number: `${count}${suffix || ""}`,
          label,
        });
      }
    }

    if (stats.clientSatisfaction) {
      const { percentage, label, suffix } = stats.clientSatisfaction;
      if (percentage !== undefined && label) {
        statsArray.push({
          number: `${percentage}${suffix || ""}`,
          label,
        });
      }
    }

    return statsArray;
  };

  const statsData = transformStats();

  return (
    <div className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading Section */}
        <SectionHeading
          title={TITLE}
          description={DESCRIPTION}
          alignment="left"
          textColor="black"
          maxWidth="max-w-4xl"
          titleClassName="text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
          descriptionClassName="text-base sm:text-lg md:text-xl"
        />

        {/* Stats Section - Only show if stats data exists from backend */}
        {statsData?.length > 0 && (
          <div className="bg-[#EEEEEE] p-3 max-w-8xl">
            <div className="mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {statsData?.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-white border-2 border-gray-300 rounded-2xl p-8 md:p-10 lg:p-12 text-center"
                  >
                    <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-4">
                      {stat.number}
                    </h3>
                    <p className="text-black text-base sm:text-lg md:text-xl font-medium">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompleteService;
