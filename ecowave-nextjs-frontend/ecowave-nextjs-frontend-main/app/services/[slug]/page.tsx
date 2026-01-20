"use client";

import { use } from "react";
import { useState, useEffect } from "react";
import {
  getServiceBySlug,
  getFeaturedServicesCached,
} from "@/lib/api/services";
import { getImageUrl } from "@/lib/utils/image";
import ServiceHero from "@/components/ui/ServiceHero";
import CompleteService from "@/sections/services/CompleteService";
import ServiceBanner from "@/sections/services/ServiceBanner";
import ProjectShowCase from "@/sections/services/ProjectShowCase";
import DesignProcess from "@/sections/services/designProcess/DesignProcess";
import OtherServices from "@/sections/services/otherServices/OtherServices";
import { Loading } from "@/components/ui";
import type { ServiceDetail } from "@/types/api";

const ServiceDetailContent = ({ slug }: { slug: string }) => {
  const [service, setService] = useState<ServiceDetail | null>(null);
  const [otherServices, setOtherServices] = useState<
    Array<{ id: string; title: string; description: string; image: string }>
  >([]);
  const [loading, setLoading] = useState(true);

  console.log("otherServices 999", otherServices);

  useEffect(() => {
    const fetchService = async () => {
      try {
        setLoading(true);
        const data = await getServiceBySlug(slug);
        setService(data);

        // Fetch featured services for OtherServices section
        const featuredServices = await getFeaturedServicesCached();
        console.log("featuredServices 1000", featuredServices);
        // Map ServiceHeroData to OtherServices format and exclude current service
        const otherServicesData = featuredServices
          .filter((s) => s.slug !== slug) // Exclude current service
          .map((s) => ({
            id: s.slug,
            title: s.hero.title,
            description: s.hero.description,
            image: s.hero.image ? getImageUrl(s.hero.image) : "",
          }));
        setOtherServices(otherServicesData);
      } catch (error) {
        console.error("Error fetching service:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [slug]);

  if (loading) {
    return (
      <div className="bg-white">
        <Loading
          variant="spinner"
          size="lg"
          type="container"
          text="Loading service details..."
          minHeight="600px"
        />
      </div>
    );
  }

  // If service not found, show 404
  if (!service) {
    return (
      <div className="text-center text-2xl font-bold min-h-screen flex items-center justify-center">
        Service not found
      </div>
    );
  }

  // Map backend data to component props
  const heroData = {
    subtitle: service.hero?.subtitle || "INTERIOR EXCELLENCE",
    title: service.hero?.title || service.title || "Service Title",
    description: service.hero?.description || service.description || "",
    buttonText: service.hero?.buttonText || "Start a Project",
    buttonHref: service.hero?.buttonHref || "/contact",
    backgroundImage:
      service.hero?.image || service.heroImage || service.image || "",
    overlayOpacity: 20,
  };

  // Map projects data with image URLs
  const projectsData = service.projects?.map((project) => ({
    ...project,
    image: getImageUrl(project.image),
  }));

  return (
    <div className="bg-white">
      {/* ServiceHero Section */}
      <ServiceHero
        className=""
        title={heroData.title}
        description={heroData.description}
        buttonText={heroData.buttonText}
        buttonHref={heroData.buttonHref}
        backgroundImage={
          heroData.backgroundImage
            ? getImageUrl(heroData.backgroundImage)
            : undefined
        }
        overlayOpacity={heroData.overlayOpacity}
      />
      {/* CompleteService Section - Maps backend data */}
      <CompleteService stats={service?.stats} />

      {/* ProjectShowCase Section - Maps backend data */}
      <ProjectShowCase
        philosophy={service.philosophy}
        projects={projectsData}
      />

      {/* DesignProcess Section - Uses default data */}
      <DesignProcess designPattern={service.designPattern} />

      {/* OtherServices Section - Maps backend data */}
      <OtherServices services={otherServices} />

      {/* ServiceBanner Section - Maps backend data */}
      <ServiceBanner
        title={service.bannerTitle}
        description={service.bannerDescription}
        backgroundImage={
          service.bannerImage ? getImageUrl(service.bannerImage) : undefined
        }
      />
    </div>
  );
};

const ServiceDetailPage = ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = use(params);
  return <ServiceDetailContent slug={slug} />;
};

export default ServiceDetailPage;
