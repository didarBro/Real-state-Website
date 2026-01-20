"use client";

import React from "react";

interface FilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  projectCount: number;
}

const PortfolioFilter = ({
  categories,
  activeCategory,
  onCategoryChange,
  projectCount,
}: FilterProps) => {
  return (
    <div className="w-full ">
      <div className="container mx-auto px-4">
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`px-6 cursor-pointer py-2.5 rounded-md text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-green-600 text-white shadow-md"
                  : "bg-gray-100 text-black font-semibold hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project Count */}
        <div className="text-center mt-12">
          <p className="text-[#999999] text-base">
            Showing{" "}
            <span className="text-4xl font-bold text-black mx-2">
              {projectCount}
            </span>{" "}
            projects
          </p>
        </div>
      </div>
    </div>
  );
};

export default PortfolioFilter;
