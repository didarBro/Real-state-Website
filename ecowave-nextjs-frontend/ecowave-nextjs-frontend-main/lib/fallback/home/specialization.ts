import type { ServiceHeroData } from "@/types/api";

/**
 * Fallback data for Specialization Section
 * This data will be used when API data is not available
 */
export const specializationFallback: ServiceHeroData[] = [
  {
    slug: "residential",
    hero: {
      title: "Residential",
      description:
        "Personalized interiors that blend comfort with modern aesthetics.",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&h=800&fit=crop&auto=format",
    },
  },
  {
    slug: "commercial",
    hero: {
      title: "Commercial",
      description:
        "Functional workplaces that support productivity and brand identity.",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop&auto=format",
    },
  },
  {
    slug: "renovation-retrofit",
    hero: {
      title: "Renovation & Retrofit",
      description:
        "Creative rejuvenation of existing structures with minimal disruption.",
      image:
        "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200&h=800&fit=crop&auto=format",
    },
  },
  {
    slug: "full-project-delivery",
    hero: {
      title: "Full Project Delivery",
      description:
        "Expert planning, consulting, and implementation from start to finish.",
      image:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=800&fit=crop&auto=format",
    },
  },
  {
    slug: "architectural-coordination",
    hero: {
      title: "Architectural Coordination",
      description:
        "Harmonizing interior and architectural elements to deliver cohesive spaces.",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=800&fit=crop&auto=format",
    },
  },
  {
    slug: "sustainable-integration",
    hero: {
      title: "Sustainable Integration",
      description:
        "Materials and systems chosen to improve energy efficiency and longevity.",
      image:
        "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&h=800&fit=crop&auto=format",
    },
  },
];
