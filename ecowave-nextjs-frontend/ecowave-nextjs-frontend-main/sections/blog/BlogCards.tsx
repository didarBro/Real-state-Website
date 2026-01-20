"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { Loading } from "@/components/ui";
import { getBlogs } from "@/lib/api/services";
import type { Blog, BlogCard } from "@/types/blog.types";
import { getImageUrl, shouldUnoptimizeImage } from "@/lib/utils/image";

interface BlogCardsProps {
  initialVisible?: number;
  cardsPerLoad?: number;
  initialBlogs?: Blog[]; // Optional: if provided from Server Component
}

const BlogCards: React.FC<BlogCardsProps> = ({
  initialVisible = 9,
  cardsPerLoad = 3,
  initialBlogs,
}) => {
  const [blogData, setBlogData] = useState<BlogCard[]>(() => {
    // If initial blogs provided, map them immediately
    if (initialBlogs && initialBlogs.length > 0) {
      return initialBlogs?.map((blog: Blog) => ({
        id: blog.id,
        image: blog.hero_image ? getImageUrl(blog.hero_image) : "",
        title: blog.title,
        category: blog.category,
        slug: blog.slug,
      }));
    }
    return [];
  });
  const [loading, setLoading] = useState(!initialBlogs);
  const [visibleCount, setVisibleCount] = useState(initialVisible);
  const hasFetchedRef = useRef(!!initialBlogs);

  useEffect(() => {
    // If blogs already provided, skip fetching
    if (initialBlogs && initialBlogs.length > 0) {
      hasFetchedRef.current = true;
      return;
    }

    // Prevent multiple fetches
    if (hasFetchedRef.current) {
      return;
    }

    const fetchBlogs = async () => {
      try {
        hasFetchedRef.current = true;
        setLoading(true);

        // Fetch only published blogs (fallback if no initialBlogs)
        const blogs = await getBlogs({
          isPublished: true,
          limit: 100, // Fetch enough blogs for pagination
        });

        // Map backend Blog data to frontend BlogCard format
        const mappedBlogs: BlogCard[] = blogs.map((blog: Blog) => ({
          id: blog.id,
          image: blog.hero_image
            ? getImageUrl(blog.hero_image)
            : "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
          title: blog.title,
          category: blog.category,
          slug: blog.slug || "",
        }));

        setBlogData(mappedBlogs);
      } catch (error) {
        console.error("Error fetching blogs:", error);
        setBlogData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [initialBlogs]);

  const visibleCards = blogData.slice(0, visibleCount);
  const hasMore = visibleCount < blogData.length;

  const handleSeeMore = () => {
    setVisibleCount((prev) => Math.min(prev + cardsPerLoad, blogData.length));
  };

  if (loading) {
    return (
      <div className="w-full bg-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <h2 className="text-left text-black text-2xl sm:text-3xl lg:text-4xl font-bold mb-8 lg:mb-12">
            Our Blog
          </h2>
          <Loading
            variant="spinner"
            size="lg"
            type="container"
            text="Loading blogs..."
            minHeight="400px"
          />
        </div>
      </div>
    );
  }

  if (!blogData || blogData.length === 0) {
    return (
      <div className="w-full bg-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <h2 className="text-left text-black text-2xl sm:text-3xl lg:text-4xl font-bold mb-8 lg:mb-12">
            Our Blog
          </h2>
          <p className="text-gray-500 text-center py-12">
            No blogs available at the moment.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white py-12 sm:py-16 lg:py-20 ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 ">
        {/* Section Title */}
        <h2 className="text-left text-black text-2xl sm:text-3xl lg:text-4xl font-bold mb-8 lg:mb-12">
          Our Blog
        </h2>

        {/* Blog Cards Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-8 lg:mb-12"
          style={{ columnGap: "16px", rowGap: "30px" }}
        >
          {visibleCards.map((card) => (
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
                className="relative w-full overflow-hidden"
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
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <p className="text-gray-400 text-sm">No Image</p>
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
                  {card.title || "No Title"}
                </h3>

                {/* Category */}
                <p className="text-gray-500 text-sm mb-3">
                  {card.category || "Uncategorized"}
                </p>

                {/* Read More Button */}
                <Button
                  href={card.slug ? `/blog/${card.slug}` : "/blog"}
                  variant="primary"
                  size="sm"
                  className="w-fit"
                >
                  Read More
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* See More Button */}
        {hasMore && (
          <div className="flex justify-center">
            <button
              onClick={handleSeeMore}
              className="px-8 py-3 text-base font-medium rounded-lg transition-all duration-200 backdrop-blur-md bg-white/20 border border-white/30 hover:bg-white/30 hover:border-white/40 text-gray-800 hover:text-gray-900 shadow-lg"
            >
              See More
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogCards;
