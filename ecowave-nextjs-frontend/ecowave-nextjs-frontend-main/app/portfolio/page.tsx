"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import ServiceHero from "@/components/ui/ServiceHero";
import PortfolioFilter from "@/sections/Portfolio/filter";
import ProductSection from "@/sections/Home/portfolio/PortfolioSection";
import { Loading } from "@/components/ui";
import { getAllProjects, getProjectTypesWithDetails } from "@/lib/api/services";
import type { PortfolioProject } from "@/types/portfolio.types";

const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [allProjects, setAllProjects] = useState<PortfolioProject[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [typeMap, setTypeMap] = useState<Map<string, string>>(new Map()); // Map: name -> slug
  const [loading, setLoading] = useState(true);
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (hasFetchedRef.current) {
      return;
    }

    const fetchData = async () => {
      try {
        hasFetchedRef.current = true;
        setLoading(true);

        // Fetch projects and types in parallel
        const [projects, types] = await Promise.all([
          getAllProjects({ limit: 100 }), // Fetch enough projects
          getProjectTypesWithDetails(), // Get types with name and slug
        ]);

        setAllProjects(projects);

        // Create a map of type name to slug for filtering
        const nameToSlugMap = new Map<string, string>();
        types.forEach((type) => {
          nameToSlugMap.set(type.name, type.slug);
        });
        setTypeMap(nameToSlugMap);

        // Set categories dynamically from database: "All" + type names from API
        // Types come from PortfolioType collection in database
        if (types && types.length > 0) {
          const typeNames = types.map((type) => type.name);
          setCategories(["All", ...typeNames]);
        } else {
          // If no types from database, show empty state or default
          setCategories(["All"]);
        }
      } catch (error) {
        console.error("Error fetching portfolio data:", error);
        setAllProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter projects based on active category
  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return allProjects;
    }

    // Get the slug for the selected category name
    const categorySlug = typeMap.get(activeCategory);

    // Filter by project type slug (projects store type as slug in database)
    const filtered = allProjects.filter((project) => {
      const projectTypeSlug = (project.type || "").toLowerCase().trim();
      const projectTypeName = (project.projectType || "").toLowerCase().trim();
      const categorySlugLower = categorySlug
        ? categorySlug.toLowerCase().trim()
        : "";
      const activeCategoryLower = activeCategory.toLowerCase().trim();

      // Primary: Match by slug (database stores type as slug)
      if (categorySlugLower && projectTypeSlug === categorySlugLower) {
        return true;
      }

      // Secondary: Match by type name
      if (projectTypeName === activeCategoryLower) {
        return true;
      }

      return false;
    });

    return filtered;
  }, [activeCategory, allProjects, typeMap]);

  if (loading) {
    return (
      <div className="bg-white mt-20 min-h-screen">
        <ServiceHero
          title="Portfolio"
          description="Explore our diverse collection of architectural projects, from residential masterpieces to commercial landmarks, each crafted with precision and passion."
          buttonText="Start a Project"
          buttonHref="/contact"
          backgroundImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
          overlayOpacity={20}
        />
        <div className="container mx-auto px-4 py-12">
          <Loading
            variant="spinner"
            size="lg"
            type="container"
            text="Loading portfolio..."
            minHeight="400px"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white mt-20">
      <ServiceHero
        title="Portfolio"
        description="Explore our diverse collection of architectural projects, from residential masterpieces to commercial landmarks, each crafted with precision and passion."
        buttonText="Start a Project"
        buttonHref="/contact"
        backgroundImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
        overlayOpacity={20}
      />
      <div className="mt-16">
        <PortfolioFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          projectCount={filteredProjects.length}
        />
      </div>

      {filteredProjects.length > 0 ? (
        <div
          className="-mt-10
        "
        >
          <ProductSection
            products={filteredProjects}
            sectionTitle=""
            sectionDescription=""
            showBackground={false}
            textColor="black"
            borderColor="border-gray-300"
          />
        </div>
      ) : (
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-gray-500 text-lg">
            No projects found in this category.
          </p>
        </div>
      )}
    </div>
  );
};

export default PortfolioPage;
