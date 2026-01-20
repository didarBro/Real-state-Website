"use client";

import React, { useState } from "react";
import type { IKeyFeature } from "@/types/portfolio.types";

interface KeyFeaturesProps {
  title?: string;
  features:
    | IKeyFeature[]
    | Array<{ text: string; borderColor?: "gray" | "green" }>; // Support both formats
}

const KeyFeatures = ({
  title = "Key Features and Amenities",
  features,
}: KeyFeaturesProps) => {
  // State to track which features are expanded
  const [expandedIndices, setExpandedIndices] = useState<Set<number>>(
    new Set()
  );

  // Toggle expand/collapse for a feature
  const toggleFeature = (index: number) => {
    setExpandedIndices((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  // Check if features are in new format (IKeyFeature[])
  const isNewFormat = (
    feature: IKeyFeature | { text: string; borderColor?: "gray" | "green" }
  ): feature is IKeyFeature => {
    return (
      typeof feature === "object" &&
      "title" in feature &&
      "bulletPoints" in feature
    );
  };

  // Convert old format to new format for rendering
  const normalizedFeatures: IKeyFeature[] = features.map((feature, index) => {
    if (isNewFormat(feature)) {
      return feature;
    }
    // Old format: convert to new format
    const oldFeature = feature as {
      text: string;
      borderColor?: "gray" | "green";
    };
    return {
      title: oldFeature.text || `Feature ${index + 1}`,
      bulletPoints: [],
    };
  });

  return (
    <section className="py-6 sm:py-8 md:py-10 lg:py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="w-full mx-auto border-2 border-gray-200 rounded-lg sm:rounded-[10px] p-4 sm:p-6 md:p-8 lg:p-10 opacity-100 flex flex-col gap-4 sm:gap-6 md:gap-8">
          {/* Title */}
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-black mb-3 sm:mb-4 md:mb-6">
            {title}
          </h2>

          {/* Features Grid - Two Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
            {normalizedFeatures.map((feature, index) => {
              const isExpanded = expandedIndices.has(index);
              const hasBulletPoints =
                feature.bulletPoints && feature.bulletPoints.length > 0;

              return (
                <div key={index} className="flex flex-col">
                  {/* Feature Title Box - Clickable if has bullet points */}
                  <div
                    onClick={() => hasBulletPoints && toggleFeature(index)}
                    className={`bg-gradient-to-r from-green-100 to-green-50 flex items-center justify-between gap-2 sm:gap-3 md:gap-4 py-2 sm:py-3 md:py-4 px-3 sm:px-4 md:px-6 border-l-4 border-green-500 ${
                      hasBulletPoints
                        ? "cursor-pointer hover:from-green-200 hover:to-green-100 transition-colors"
                        : ""
                    }`}
                  >
                    {/* Feature Title */}
                    <p className="text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed flex-1">
                      {feature.title}
                    </p>

                    {/* Caret Icon - Only show if has bullet points */}
                    {hasBulletPoints && (
                      <svg
                        className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-gray-600 transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    )}
                  </div>

                  {/* Bullet Points - Expandable */}
                  {hasBulletPoints && isExpanded && (
                    <div className="mt-2 ml-3 sm:ml-4 md:ml-6 space-y-2 transition-all duration-300 ease-in-out">
                      {feature.bulletPoints.map((bulletPoint, bulletIndex) => (
                        <div
                          key={bulletIndex}
                          className="flex items-start gap-2 text-gray-600 text-xs sm:text-sm"
                        >
                          <span className="text-green-500 mt-1">•</span>
                          <span className="leading-relaxed">{bulletPoint}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;
