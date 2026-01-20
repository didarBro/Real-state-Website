"use client";

import React, { useState } from "react";
import { Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import type { Blog } from "@/types/blog.types";
import {
  getSocialShareUrls,
  openShareWindow,
  copyToClipboard,
} from "@/lib/utils/share";

interface BlogContentProps {
  blog: Blog;
}

const BlogContent: React.FC<BlogContentProps> = ({ blog }) => {
  const [currentUrl] = useState(() => {
    if (typeof window !== "undefined") {
      return window.location.href;
    }
    return "";
  });

  // Format publication date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Format reading time
  const formatReadingTime = (minutes: number) => {
    return `${minutes} Min`;
  };

  const publicationDate = blog.publicationDate
    ? formatDate(blog.publicationDate)
    : "N/A";
  const readingTime = formatReadingTime(blog.readingTime);
  const category = blog.category || "Uncategorized";
  const authorName = blog.authorName || "Anonymous";
  const tableOfContents = blog.tableOfContents || [];

  // Get share URLs
  const shareTitle = blog.title || "Check out this article";
  const shareDescription = blog.introduction?.description || "";
  const shareUrls = getSocialShareUrls(
    currentUrl,
    shareTitle,
    shareDescription
  );

  // Handle social media share
  const handleSocialShare = async (platform: keyof typeof shareUrls) => {
    // Instagram doesn't support direct URL sharing, so copy link to clipboard
    if (platform === "instagram") {
      try {
        await copyToClipboard(currentUrl);
        // You could show a toast notification here
      } catch (error) {
        console.error("Failed to copy link:", error);
      }
    } else {
      openShareWindow(shareUrls[platform]);
    }
  };

  return (
    <div className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left Side - Main Content */}
          <div className="flex-1" style={{ maxWidth: "870px" }}>
            {/* Introduction Section */}
            <div className="border-r border-b border-gray-300 w-full py-8 sm:py-[60px] pl-6 sm:pl-[80px] pr-6 sm:pr-[60px] min-h-[237px]">
              <h2 className="text-black text-2xl sm:text-3xl font-semibold mb-4">
                {blog.introduction?.title || "Introduction"}
              </h2>
              <p className="text-[#999999] text-base leading-relaxed">
                {blog.introduction?.description || "No introduction available."}
              </p>
            </div>

            {/* Description Section */}
            <div className="border-b border-r border-gray-300 w-full py-8 sm:py-[60px] pl-6 sm:pl-[80px] pr-6 sm:pr-[60px] min-h-[692px] space-y-6">
              <h2 className="text-black text-2xl sm:text-3xl font-semibold mb-6">
                {blog.descriptionSection?.title || "Content"}
              </h2>
              <div className="text-[#999999] text-base leading-relaxed whitespace-pre-line">
                {blog.descriptionSection?.description ||
                  "No content available."}
              </div>

              {/* Additional Content (Hidden by default) - Not needed if all content is in descriptionSection */}
            </div>
          </div>

          {/* Right Side - Sidebar */}
          <div className="w-full lg:w-[400px] shrink-0">
            <div className="sticky top-8 space-y-0">
              {/* Publication Details and Table of Contents Section */}
              <div className="space-y-8">
                {/* Publication Details Section */}
                <div className="rounded-lg p-6 bg-white">
                  <div className="grid grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div className="space-y-6">
                      <div>
                        <p className="text-[#999999] text-sm mb-2">
                          Publication Date
                        </p>
                        <p className="text-black font-semibold text-base">
                          {publicationDate}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#999999] text-sm mb-2">
                          Reading Time
                        </p>
                        <p className="text-black font-semibold text-base">
                          {readingTime}
                        </p>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                      <div>
                        <p className="text-[#999999] text-sm mb-2">Category</p>
                        <p className="text-black font-semibold text-base">
                          {category}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#999999] text-sm mb-2">
                          Author Name
                        </p>
                        <p className="text-black font-semibold text-base">
                          {authorName}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Table of Contents Section */}
                <div className="">
                  <h3 className="text-[#999999] text-lg font-bold mb-4">
                    Table of Contents
                  </h3>
                  <ul className="space-y-2.5 bg-[#F4F4F5] rounded-lg p-6">
                    {tableOfContents.map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="text-black text-2xl font-extrabold shrink-0">
                          •
                        </span>
                        <a
                          href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                          className="text-black hover:text-[#3DB246] text-sm transition-colors leading-relaxed"
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-b  border-gray-300 w-full pb-6 "></div>

              {/* Share Section */}
              <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-6 mt-5 ">
                <h3 className="text-black text-lg font-bold mb-4">Share</h3>

                {/* Share Options - First Row: Facebook, Instagram, LinkedIn */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {/* Facebook */}
                  <button
                    onClick={() => handleSocialShare("facebook")}
                    className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 relative group flex flex-col items-center justify-center border border-gray-100 hover:border-[#1877F2]"
                  >
                    {/* Arrow Icon - Top Right */}
                    <div className="absolute top-3 right-3">
                      <svg
                        className="w-4 h-4 text-black opacity-40 group-hover:opacity-100 transition-opacity duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 17L17 7M17 7H7M17 7V17"
                        />
                      </svg>
                    </div>
                    <Facebook className="w-8 h-8 text-[#1877F2] mb-2" />
                    <span className="text-black hover:text-[#3DB246] font-medium text-sm transition-colors duration-300">
                      Facebook
                    </span>
                  </button>

                  {/* Instagram */}
                  <button
                    onClick={() => handleSocialShare("instagram")}
                    className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 relative group flex flex-col items-center justify-center border border-gray-100 hover:border-[#E4405F] cursor-pointer"
                  >
                    {/* Arrow Icon - Top Right */}
                    <div className="absolute top-3 right-3">
                      <svg
                        className="w-4 h-4 text-black opacity-40 group-hover:opacity-100 transition-opacity duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 17L17 7M17 7H7M17 7V17"
                        />
                      </svg>
                    </div>
                    <Instagram className="w-8 h-8 text-[#E4405F] mb-2" />
                    <span className="text-black hover:text-[#3DB246] font-medium text-sm transition-colors duration-300">
                      Instagram
                    </span>
                  </button>

                  {/* LinkedIn */}
                  <button
                    onClick={() => handleSocialShare("linkedin")}
                    className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 relative group flex flex-col items-center justify-center border border-gray-100 hover:border-[#0A66C2] cursor-pointer"
                  >
                    {/* Arrow Icon - Top Right */}
                    <div className="absolute top-3 right-3">
                      <svg
                        className="w-4 h-4 text-black opacity-40 group-hover:opacity-100 transition-opacity duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 17L17 7M17 7H7M17 7V17"
                        />
                      </svg>
                    </div>
                    <Linkedin className="w-8 h-8 text-[#0A66C2] mb-2" />
                    <span className="text-black hover:text-[#3DB246] font-medium text-sm transition-colors duration-300">
                      LinkedIn
                    </span>
                  </button>
                </div>

                {/* Second Row: WhatsApp in the middle */}
                <div className="flex justify-center">
                  <button
                    onClick={() => handleSocialShare("whatsapp")}
                    className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 relative group flex flex-col items-center justify-center border border-gray-100 hover:border-[#25D366] w-full max-w-[200px] cursor-pointer"
                  >
                    {/* Arrow Icon - Top Right */}
                    <div className="absolute top-3 right-3">
                      <svg
                        className="w-4 h-4 text-black opacity-40 group-hover:opacity-100 transition-opacity duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 17L17 7M17 7H7M17 7V17"
                        />
                      </svg>
                    </div>
                    <MessageCircle className="w-8 h-8 text-[#25D366] mb-2" />
                    <span className="text-black hover:text-[#3DB246] font-medium text-sm transition-colors duration-300">
                      WhatsApp
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogContent;
