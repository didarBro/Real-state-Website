"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { Loading } from "@/components/ui";
import { getBlogs } from "@/lib/api/services";
import { shouldUnoptimizeImage } from "@/lib/utils/image";
import type { Blog } from "@/types/blog.types";

interface SimilarNewsCard {
  id: string;
  image: string;
  title: string;
  category: string;
  slug: string;
}

interface SimilarNewsProps {
  title?: string;
  viewAllHref?: string;
  currentBlogSlug?: string;
  currentBlogCategory?: string;
}

const SimilarNews: React.FC<SimilarNewsProps> = ({
  title = "Similar News",
  viewAllHref = "/blog",
  currentBlogSlug,
  currentBlogCategory,
}) => {
  const [similarNewsData, setSimilarNewsData] = useState<SimilarNewsCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSimilarBlogs = async () => {
      try {
        setLoading(true);

        // First, try to fetch blogs from the same category
        let blogs: Blog[] = [];

        if (currentBlogCategory) {
          blogs = await getBlogs({
            category: currentBlogCategory,
            isPublished: true,
            limit: 10, // Fetch more to filter out current blog
          });
        }

        // Filter out current blog
        let filteredBlogs = blogs.filter(
          (blog: Blog) => blog.slug !== currentBlogSlug
        );

        // If we don't have enough blogs (less than 3) in the same category,
        // fetch additional blogs from other categories as fallback
        if (filteredBlogs.length < 3) {
          const allBlogs = await getBlogs({
            isPublished: true,
            limit: 20, // Fetch more to get enough blogs
          });

          // Get blogs from other categories (excluding current blog and already fetched ones)
          const otherCategoryBlogs = allBlogs.filter(
            (blog: Blog) =>
              blog.slug !== currentBlogSlug &&
              blog.category !== currentBlogCategory &&
              !filteredBlogs.some((b) => b.id === blog.id)
          );

          // Combine: same category blogs first, then other category blogs
          filteredBlogs = [
            ...filteredBlogs,
            ...otherCategoryBlogs.slice(0, 3 - filteredBlogs.length),
          ];
        }

        // Map to SimilarNewsCard format and limit to 3
        const mappedBlogs = filteredBlogs.slice(0, 3).map((blog: Blog) => ({
          id: blog.id,
          image:
            blog.hero_image ||
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
          title: blog.title,
          category: blog.category,
          slug: blog.slug,
        }));

        setSimilarNewsData(mappedBlogs);
      } catch (error) {
        console.error("Error fetching similar blogs:", error);
        setSimilarNewsData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSimilarBlogs();
  }, [currentBlogSlug, currentBlogCategory]);

  const formatNumber = (num: number): string => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  if (loading) {
    return (
      <div className="w-full bg-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <h2 className="text-black text-2xl sm:text-3xl lg:text-4xl font-bold mb-8 lg:mb-12">
            {title}
          </h2>
          <Loading
            variant="spinner"
            size="lg"
            type="container"
            text="Loading similar blogs..."
            minHeight="300px"
          />
        </div>
      </div>
    );
  }

  if (!similarNewsData || similarNewsData.length === 0) {
    return null;
  }

  return (
    <div className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 lg:mb-12 gap-4">
          {/* Title */}
          <h2 className="text-black text-2xl sm:text-3xl lg:text-4xl font-bold">
            {title}
          </h2>

          {/* View All Button */}
          <Button
            href={viewAllHref}
            variant="primary"
            size="md"
            icon={
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            }
          >
            View All News
          </Button>
        </div>

        {/* Cards Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          style={{ columnGap: "16px" }}
        >
          {similarNewsData.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
              style={{
                width: "100%",
                maxWidth: "406.67px",
                height: "360px",
                margin: "0 auto",
              }}
            >
              {/* Image */}
              <div
                className="relative w-full overflow-hidden bg-gray-200"
                style={{ height: "200px" }}
              >
                {card.image ? (
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover"
                    style={{ borderRadius: "8px 8px 0 0" }}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 406.67px"
                    unoptimized={shouldUnoptimizeImage(card.image)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-200">
                    <svg
                      className="w-16 h-16 text-gray-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Content */}
              <div
                className="flex-1 flex flex-col justify-between p-4"
                style={{ minHeight: "118px" }}
              >
                {/* Title */}
                <h3 className="text-black text-base font-bold mb-2">
                  {card.title}
                </h3>

                {/* Category */}
                <p className="text-gray-500 text-sm mb-3">{card.category}</p>

                {/* Bottom Row: Read More Button */}
                <div className="flex items-center justify-end">
                  <Button
                    href={`/blog/${card.slug}`}
                    variant="primary"
                    size="sm"
                    className="w-fit"
                  >
                    Read More
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SimilarNews;
