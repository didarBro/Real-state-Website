import React from "react";
import Image from "next/image";
import { PortfolioProject } from "@/types/portfolio.types";
import { getImageUrl } from "@/lib/utils/image";

interface ProductGridProps {
  products: PortfolioProject[];
  borderColor?: string;
}

const ProductGrid = ({
  products,
  borderColor = "border-[#5A5A5A]",
}: ProductGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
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

        // Map portfolio project to component props
        const imageUrl = getImageUrl(item.images[0].afterImage.url);
        const href = `/portfolio/${item.slug}`;

        return (
          <a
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
              className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110 "
              src={imageUrl}
              alt={item.title}
            />

            {/* Overlay with white/light background */}
            <div className="absolute inset-0 bg-white/60 m-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                {/* Top Content - Title */}
                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
                  <h2 className="text-4xl md:text-[32px] font-light text-black leading-tight">
                    {item.title}
                  </h2>
                  <h3 className="text-4xl md:text-[32px] font-light text-[#5B5B5B] leading-tight">
                    {item.location}
                  </h3>
                </div>

                {/* Bottom Content - Description and Arrow */}
                <div className="flex items-end justify-between transform translate-y-8 group-hover:translate-y-0 transition-transform duration-700 delay-100">
                  <p className="text-[#5B5B5B] text-base md:text-lg font-normal max-w-[210px]">
                    {item.description}
                  </p>

                  {/* Arrow Button */}
                  <div className="shrink-0 w-[50px] h-[50px] md:w-20 md:h-20 rounded-full bg-[#1A1A1A66] flex items-center justify-center border border-slate-100 transition-colors duration-300">
                    <svg
                      className="w-8 h-8 text-white bg-transparent transform -rotate-45"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 12h14M12 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
};

export default ProductGrid;







