import React from "react";
import ProductGrid from "@/sections/Home/portfolio/PortfolioGrid";
import { PortfolioProject } from "@/types/portfolio.types";

interface ProductsSectionProps {
  products: PortfolioProject[];
  sectionLabel?: string;
  sectionTitle?: string;
  sectionDescription?: string;
  borderColor?: string;
  paddingY?: string;
}

const ProductsSection = ({
  products,
  sectionLabel = "Signature Projects",
  sectionTitle = "Defining Works",
  sectionDescription = "Projects that shaped my architectural philosophy",
  borderColor = "border-[#5A5A5A]",
  paddingY = "py-16 md:py-24",
}: ProductsSectionProps) => {
  return (
    <section className="w-full bg-white">
      <div className={`${paddingY}`}>
        {/* Section Header - Matching JourneySection Style */}
        <div className="mb-12">
          <p className="text-[#3DB246] font-semibold text-[16px] mb-4">
            {sectionLabel}
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-[#000000] mb-4">
            {sectionTitle}
          </h2>
          <p className="text-[#999999] font-medium text-lg">
            {sectionDescription}
          </p>
        </div>

        {/* Product Grid */}
        <ProductGrid products={products} borderColor={borderColor} />
      </div>
    </section>
  );
};

export default ProductsSection;
