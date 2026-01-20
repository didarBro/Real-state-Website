"use client";

import React, { useState, useEffect, useRef } from "react";
import { SectionHeading, Loading } from "@/components/ui";
import Image from "next/image";
import { PortfolioProject } from "@/types/portfolio.types";
import ProductGrid from "./PortfolioGrid";
import { useRouter } from "next/navigation";
import { getFeaturedProjects } from "@/lib/api/services";

interface ProductSectionProps {
  products?: PortfolioProject[]; // Optional: if provided from Server Component
  sectionTitle?: string;
  sectionDescription?: string;
  backgroundImage?: string;
  alignment?: "left" | "center";
  textColor?: "white" | "black";
  maxWidth?: string;
  showBackground?: boolean;
  borderColor?: string;
  paddingX?: string;
  paddingY?: string;
}

const ProductSection = ({
  products: initialProducts,
  sectionTitle = "Our Project",
  sectionDescription = "Lorem ipsum dolor sit amet consectetur. Mi ut vestibulum sagittis ornare fringilla semper congue faucibus quis. Quis est faucibus quis amet mattis quis dui lorem maecenas. In non nec id vel.",
  backgroundImage = "/images/product/productBG.jpg",
  textColor = "white",
  maxWidth = "max-w-3xl",
  showBackground = true,
  borderColor = "border-[#5A5A5A]",
  paddingX = "px-4",
  paddingY = "py-12 sm:py-16 lg:py-20",
}: ProductSectionProps) => {
  const router = useRouter();


  const handleArrowClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    router.push("/portfoliodet");
  };

  const [products, setProducts] = useState<PortfolioProject[]>(
    initialProducts || []
  );
  const [loading, setLoading] = useState(!initialProducts);
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    // Update products when initialProducts prop changes (for filtering)
    if (initialProducts && initialProducts.length >= 0) {
      setProducts(initialProducts);
      hasFetchedRef.current = true;
      setLoading(false);
      return;
    }

    // Prevent multiple fetches if already fetched
    if (hasFetchedRef.current) {
      return;
    }

    // Fetch products only if no initialProducts provided
    const fetchProducts = async () => {
      try {
        hasFetchedRef.current = true;
        setLoading(true);
        const data = await getFeaturedProjects();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching featured projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [initialProducts]);

  if (loading) {
    return (
      <section className="relative w-full min-h-screen">
        {showBackground && (
          <Image
            width={1000}
            height={1000}
            className="absolute inset-0 h-full w-full object-cover"
            src={backgroundImage}
            alt="Background"
          />
        )}
        <div
          className={`relative container mx-auto ${paddingX} z-10 ${paddingY}`}
        >
          <Loading
            variant="spinner"
            size="lg"
            type="container"
            text="Loading projects..."
            minHeight="400px"
          />
        </div>
      </section>
    );
  }

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section className="relative w-full min-h-screen">
      {/* Background Image */}
      {showBackground && (
        <Image
          width={1000}
          height={1000}
          className="absolute inset-0 h-full w-full object-cover"
          src={backgroundImage}
          alt="Background"
        />
      )}

      {/* Product Grid */}
      <div
        className={`relative container mx-auto ${paddingX} z-10 ${paddingY} cursor-pointer`}
      >
        {/* Header Section */}
        <SectionHeading
          title={sectionTitle}
          description={sectionDescription}
          textColor={textColor}
          maxWidth={maxWidth}
        />

        {/* Product Grid */}
        <ProductGrid products={products} borderColor={borderColor} />
      </div>
    </section>
  );
};

export default ProductSection;
