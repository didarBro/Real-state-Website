"use client";

import React, { useState, useEffect } from "react";
import { getMediaPublications, type MediaPublication } from "@/lib/api/services/mediaPublications";
import Image from "next/image";
import { shouldUnoptimizeImage } from "@/lib/utils/image";

const Media = () => {
  const [publications, setPublications] = useState<MediaPublication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getMediaPublications();
        setPublications(data);
      } catch (error) {
        console.error("Error fetching media publications:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Get featured article (first item) and other publications
  const featuredArticle = publications.length > 0 ? publications[0] : null;
  const otherPublications = publications.slice(1);

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen container mx-auto max-w-container px-4 sm:px-6 md:px-10 pt-16 sm:pt-20 md:pt-28 py-12 sm:py-16 md:py-20 bg-white">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3 sm:mb-4 text-gray-900">
            Media & Publications
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed px-4">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  // Show empty state if no publications
  if (publications.length === 0) {
    return (
      <div className="min-h-screen container mx-auto max-w-container px-4 sm:px-6 md:px-10 pt-16 sm:pt-20 md:pt-28 py-12 sm:py-16 md:py-20 bg-white">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3 sm:mb-4 text-gray-900">
            Media & Publications
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed px-4">
            No media publications available at the moment.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Custom Scrollbar Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #888;
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #555;
          }
          /* Firefox */
          .custom-scrollbar {
            scrollbar-width: thin;
            scrollbar-color: #888 #f1f1f1;
          }
        `
      }} />
      <div className="min-h-screen container mx-auto max-w-container px-4 sm:px-6 md:px-10 pt-16 sm:pt-20 md:pt-28 py-12 sm:py-16 md:py-20 bg-white">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3 sm:mb-4 text-gray-900">
            Media & Publications
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed px-4">
            Looking at its layout. The point of using very perfectly is that it
            has a more-or-less normal distribution of letters, as opposed
          </p>
        </div>

        {/* Content Grid */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8">
          {/* Featured Left Card (Linkable) */}
          {featuredArticle && (
            <a
              href={featuredArticle.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full lg:flex-[1.2] lg:min-w-[350px] h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] rounded-xl bg-cover bg-center relative overflow-hidden block group"
              style={{
                backgroundImage: featuredArticle.img
                  ? `url("${featuredArticle.img}")`
                  : undefined,
                backgroundColor: featuredArticle.img ? undefined : "#f3f4f6",
              }}
            >
              {/* Overlay to darken on hover */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 lg:p-10 text-white bg-gradient-to-t from-black/80 to-transparent">
                <span className="text-xs sm:text-sm opacity-90 block mb-2 sm:mb-2.5">
                  {featuredArticle.org}
                </span>
                <h3 className="text-lg sm:text-xl md:text-2xl font-medium leading-tight group-hover:underline underline-offset-4 decoration-1">
                  {featuredArticle.title}
                </h3>
              </div>
            </a>
          )}

          {/* Right List (Linkable Items) */}
          <div className="w-full lg:flex-1 lg:min-w-[350px] flex flex-col gap-3 sm:gap-4 max-h-[300px] sm:max-h-[350px] md:max-h-[400px] lg:max-h-[450px] overflow-y-auto custom-scrollbar pr-2">
          {otherPublications.map((item) => (
            <a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center bg-gray-100 p-4 sm:p-5 rounded-xl transition-all duration-200 ease-in-out cursor-pointer hover:bg-gray-200 hover:scale-[1.02]"
            >
              {/* Image Container (Square Shape) */}
              <div className="mr-3 sm:mr-4 w-8 h-8 sm:w-10 sm:h-10 rounded overflow-hidden shrink-0 shadow-sm bg-white flex items-center justify-center">
                {item.img ? (
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                    unoptimized={shouldUnoptimizeImage(item.img)}
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gray-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                    </svg>
                  </div>
                )}
              </div>

              {/* Text content */}
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <span className="text-green-600 text-[10px] sm:text-xs font-bold uppercase tracking-wide">
                  {item.org}
                </span>
                <h4 className="text-sm sm:text-[15px] m-0 text-gray-900 font-semibold leading-snug line-clamp-2">
                  {item.title}
                </h4>
                <span className="text-[10px] sm:text-[11px] text-gray-500 font-medium">
                  {item.date}
                </span>
              </div>
            </a>
          ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Media;
