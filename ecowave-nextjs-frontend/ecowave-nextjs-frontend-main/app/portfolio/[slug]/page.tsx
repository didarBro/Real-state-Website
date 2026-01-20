import React from "react";
import { notFound } from "next/navigation";
import ServiceHero from "@/components/ui/ServiceHero";
import ProjectDetails from "@/sections/portfoliodet/ProjectDetails";
import ImageGallery from "@/sections/portfoliodet/ImageGallery";
import ProjectOverview from "@/sections/portfoliodet/ProjectOverview";
import KeyFeatures from "@/sections/portfoliodet/KeyFeatures";
import VideoSection from "@/sections/portfoliodet/VideoSection";
import SeeMoreProjects from "@/sections/portfoliodet/SeeMoreProjects";
import { getProjectBySlugCached, getAllProjects } from "@/lib/api/services";

interface PortfolioPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const PortfolioDetailPage = async ({ params }: PortfolioPageProps) => {
  // Await params in Next.js 16+
  const { slug } = await params;

  // Fetch project by slug from API
  const project = await getProjectBySlugCached(slug);

  console.log("project", project);

  // If project not found, show 404
  if (!project) {
    notFound();
  }

  // Prepare ProjectDetails data
  const projectDetailsData = {
    client: project.client || "N/A",
    time: project.year || "N/A",
    duration: project.duration || "N/A",
    area: project.area || "N/A",
    location: project.location || "N/A",
  };

  // Prepare ImageGallery image pairs from project.images
  // Thumbnails will show only afterImage, clicking will show before/after pair
  const imagePairs =
    project.images && project.images.length > 0
      ? project.images.map((imgPair, pairIndex) => ({
          beforeImage: imgPair.beforeImage?.url
            ? {
                src: imgPair.beforeImage.url,
                alt: `${project.title} - Before ${pairIndex + 1}`,
              }
            : undefined,
          afterImage: imgPair.afterImage?.url
            ? {
                src: imgPair.afterImage.url,
                alt: `${project.title} - After ${pairIndex + 1}`,
              }
            : {
                src:
                  project.hero_image ||
                  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
                alt: `${project.title} - Image ${pairIndex + 1}`,
              },
        }))
      : [
          // Fallback to hero_image if no images
          {
            afterImage: {
              src:
                project.hero_image ||
                "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
              alt: project.title,
            },
          },
        ];

  // Prepare KeyFeatures from project.keyFeatures array
  // Handle both old format (string[]) and new format (IKeyFeature[])
  const keyFeatures =
    project.keyFeatures && project.keyFeatures.length > 0
      ? project.keyFeatures.map((feature) => {
          // Check if feature is an object with title and bulletPoints (new format)
          if (
            typeof feature === "object" &&
            "title" in feature &&
            "bulletPoints" in feature
          ) {
            // New format: {title: string, bulletPoints: string[]}
            return feature as { title: string; bulletPoints: string[] };
          } else {
            // Old format: string[] - convert to new format
            return {
              title: feature as string,
              bulletPoints: [],
            };
          }
        })
      : [];

  // Prepare VideoSection videos from testimonial.videos array
  const videos =
    project.testimonial?.videos && project.testimonial.videos.length > 0
      ? project.testimonial.videos.map((video) => ({
          src: video.videoUrl,
          title: project.testimonial?.title || project.title,
          thumbnail: video.thumbnail_url,
        }))
      : [];

  console.log("videos", videos);

  // Fetch related projects (excluding current project)
  const allProjects = await getAllProjects({ limit: 10 });
  const filteredProjects = allProjects.filter(
    (p) => p.id !== project.id && p.slug !== project.slug
  );
  const relatedProjects = filteredProjects.slice(0, 5).map((p, index) => {
    // Create unique numeric ID by combining index with hash of string ID
    // This ensures uniqueness even if parseInt produces duplicates
    const stringId = p.id || p.slug || `project-${index}`;
    const numericId = parseInt(stringId.replace(/\D/g, "")) || 0;
    // Combine with index to ensure uniqueness
    const uniqueId = numericId + index * 10000;

    return {
      id: uniqueId,
      title: p.title,
      location: p.location,
      duration: p.duration || p.year,
      description: p.description,
      image: p.hero_image || "",
      href: `/portfolio/${p.slug}`,
    };
  });

  return (
    <div className="mt-20">
      {/* Hero Section */}
      <ServiceHero
        title={project.title}
        description={project.description}
        buttonText="Start a Project"
        backgroundImage={
          project.hero_image ||
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
        }
        overlayOpacity={40}
        height={{
          mobile: "500px",
          tablet: "600px",
          desktop: "700px",
        }}
      />

      {/* Project Details */}
      <div className="bg-[#EEEEEE]">
        <ProjectDetails data={projectDetailsData} />
      </div>

      {/* Image Gallery */}
      {imagePairs.length > 0 && <ImageGallery imagePairs={imagePairs} />}

      {/* Project Overview */}
      {project.projectOverview && (
        <ProjectOverview description={project.projectOverview} />
      )}

      {/* Key Features */}
      {keyFeatures.length > 0 && <KeyFeatures features={keyFeatures} />}

      {/* Video Section (Testimonial) */}
      {videos.length > 0 && <VideoSection videos={videos} />}

      {/* See More Projects */}
      {relatedProjects.length > 0 && (
        <SeeMoreProjects projects={relatedProjects} title="See More Projects" />
      )}
    </div>
  );
};

export default PortfolioDetailPage;
