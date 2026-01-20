"use client";

import React from "react";
import Image from "next/image";
import { PortfolioProject } from "@/types/portfolio.types";
import { getImageUrl, shouldUnoptimizeImage } from "@/lib/utils/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface ProductGridProps {
  products: PortfolioProject[];
  borderColor?: string;
}

const ProductGrid = ({
  products,
  borderColor = "border-[#5A5A5A]",
}: ProductGridProps) => {
  const router = useRouter();

  console.log("products 222", products);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ">
      {products.map((item, index) => {
        const colPosition = index % 3;
        const isFirstColumn = colPosition === 0;
        const isLastColumn = colPosition === 2;

        // Safety check: Ensure images array exists and has at least one item
        if (
          !item.images ||
          !Array.isArray(item.images) ||
          item.images.length === 0
        ) {
          console.warn(`Product ${item.id} (${item.title}) has no images`);
          return null;
        }

        // Safety check: Ensure afterImage exists
        if (!item.images[0]?.afterImage?.url) {
          console.warn(`Product ${item.id} (${item.title}) has no afterImage`);
          return null;
        }

        console.log(item.hero_image, "item.hero_image 999");

        // Map portfolio project to component props
        const imageUrl = getImageUrl(item.hero_image);
        const href = `/portfolio/${item.slug}`;

        return (
          <Link
            key={item.id}
            href={href}
            className={`group relative aspect-square p-10 overflow-hidden ${borderColor} 
              ${index < 3 ? "border-t" : ""}
              ${isFirstColumn ? "border-r border-b" : ""} 
              ${colPosition === 1 ? "border-b" : ""} 
              ${isLastColumn ? "border-b border-l" : ""}
              transition-all duration-500 cursor-pointer`}
          >
            {/* Image */}
            <Image
              width={500}
              height={500}
              className="h-full w-full object-cover transition-all duration-700 group-hover:scale-125"
              src={imageUrl}
              alt={item.title}
              unoptimized={shouldUnoptimizeImage(imageUrl)}
            />

            {/* Dark Overlay with Information */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500  pointer-events-none group-hover:pointer-events-auto">
              <div className="absolute inset-0 p-12 flex flex-col justify-between">
                {/* Top Content - Title and Location */}
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight mb-2">
                    {item.title}
                  </h2>
                  <h3 className="text-base sm:text-lg text-white/90 leading-tight">
                    {item.location}
                  </h3>
                </div>

                {/* Middle Content - Duration and Aesthetics */}
                <div className="flex gap-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {item.duration && (
                    <div className="flex items-center gap-2 text-white">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M10.75 9.38V4H9.25V10L13.493 14.243L14.553 13.183L10.75 9.38ZM10 20C4.477 20 0 15.523 0 10C0 4.477 4.477 0 10 0C15.523 0 20 4.477 20 10C20 15.523 15.523 20 10 20Z"
                          fill="white"
                        />
                      </svg>

                      <span className="text-sm sm:text-base">
                        {item.duration}
                      </span>
                    </div>
                  )}
                  {(item.projectType || item.type) && (
                    <div className="flex items-center gap-2 text-white">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17.5 12C17.1022 12 16.7206 11.842 16.4393 11.5607C16.158 11.2794 16 10.8978 16 10.5C16 10.1022 16.158 9.72064 16.4393 9.43934C16.7206 9.15804 17.1022 9 17.5 9C17.8978 9 18.2794 9.15804 18.5607 9.43934C18.842 9.72064 19 10.1022 19 10.5C19 10.8978 18.842 11.2794 18.5607 11.5607C18.2794 11.842 17.8978 12 17.5 12ZM14.5 8C14.1022 8 13.7206 7.84196 13.4393 7.56066C13.158 7.27936 13 6.89782 13 6.5C13 6.10218 13.158 5.72064 13.4393 5.43934C13.7206 5.15804 14.1022 5 14.5 5C14.8978 5 15.2794 5.15804 15.5607 5.43934C15.842 5.72064 16 6.10218 16 6.5C16 6.89782 15.842 7.27936 15.5607 7.56066C15.2794 7.84196 14.8978 8 14.5 8ZM9.5 8C9.10218 8 8.72064 7.84196 8.43934 7.56066C8.15804 7.27936 8 6.89782 8 6.5C8 6.10218 8.15804 5.72064 8.43934 5.43934C8.72064 5.15804 9.10218 5 9.5 5C9.89782 5 10.2794 5.15804 10.5607 5.43934C10.842 5.72064 11 6.10218 11 6.5C11 6.89782 10.842 7.27936 10.5607 7.56066C10.2794 7.84196 9.89782 8 9.5 8ZM6.5 12C6.10218 12 5.72064 11.842 5.43934 11.5607C5.15804 11.2794 5 10.8978 5 10.5C5 10.1022 5.15804 9.72064 5.43934 9.43934C5.72064 9.15804 6.10218 9 6.5 9C6.89782 9 7.27936 9.15804 7.56066 9.43934C7.84196 9.72064 8 10.1022 8 10.5C8 10.8978 7.84196 11.2794 7.56066 11.5607C7.27936 11.842 6.89782 12 6.5 12ZM12 3C9.61305 3 7.32387 3.94821 5.63604 5.63604C3.94821 7.32387 3 9.61305 3 12C3 14.3869 3.94821 16.6761 5.63604 18.364C7.32387 20.0518 9.61305 21 12 21C12.3978 21 12.7794 20.842 13.0607 20.5607C13.342 20.2794 13.5 19.8978 13.5 19.5C13.5 19.11 13.35 18.76 13.11 18.5C12.88 18.23 12.73 17.88 12.73 17.5C12.73 17.1022 12.888 16.7206 13.1693 16.4393C13.4506 16.158 13.8322 16 14.23 16H16C17.3261 16 18.5979 15.4732 19.5355 14.5355C20.4732 13.5979 21 12.3261 21 11C21 6.58 16.97 3 12 3Z"
                          fill="white"
                        />
                      </svg>

                      <span className="text-sm sm:text-base">
                        {item.projectType || item.type}
                      </span>
                    </div>
                  )}
                </div>

                {/* Bottom Content - Description and Learn More Button */}
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  <p className="text-white text-sm sm:text-base leading-relaxed mb-4 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Learn More Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      router.push(href);
                    }}
                    className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 bg-[#3DB246] hover:bg-[#20b955] text-white font-medium rounded-lg transition-colors duration-300 text-sm sm:text-base cursor-pointer z-10 relative"
                  >
                    <span>Learn More</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default ProductGrid;
