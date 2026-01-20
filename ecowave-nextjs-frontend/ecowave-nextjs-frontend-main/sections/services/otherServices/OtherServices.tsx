"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";

interface Service {
  id: number | string;
  title: string;
  description: string;
  image: string;
}

interface OtherServicesProps {
  services: Service[];
}

// Dummy data for fallback
const dummyServices: Service[] = [
  {
    id: 1,
    title: "Architectural Design",
    description:
      "Transform your vision into stunning architectural masterpieces with our expert design services.",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Landscape Architecture",
    description:
      "Create beautiful outdoor spaces that harmonize with nature and enhance your property's value.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Sustainable Building",
    description:
      "Eco-friendly construction solutions that reduce environmental impact while maximizing efficiency.",
    image:
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&h=600&fit=crop",
  },
  {
    id: 4,
    title: "Project Management",
    description:
      "End-to-end project management ensuring timely delivery and quality execution of your projects.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
  },
];

const OtherServices = ({ services }: OtherServicesProps) => {
  const router = useRouter();

  // Ensure services is an array, default to dummy data if not provided or empty
  const servicesArray =
    Array.isArray(services) && services.length > 0 ? services : dummyServices;

  // Split services: first service for left featured card, rest for right grid
  const firstService = servicesArray[0];
  const remainingServices = servicesArray.slice(1);

  console.log("remainingServices", remainingServices);

  return (
    <section className="w-full bg-white py-8 sm:py-12 md:py-16 lg:py-20 container mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-16">
        {/* Left Side - Heading and Description */}
        <div className="flex flex-col   justify-between gap-6 md:col-span-1 lg:col-span-1">
          <div className="flex flex-col justify-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 sm:mb-4 md:mb-6">
              Explore Other Services
            </h2>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-500 leading-relaxed max-w-lg">
              Building a real estate portfolio requires a strategic approach.
              Estatein&apos;s Investment Advisory Service empowers you to make
              smart investments and informed decisions.
            </p>
          </div>
          <div
            className="relative group rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ease-in-out hover:scale-105 mt-4 md:mt-0"
            onClick={() => {
              // Use first service if available, otherwise default to interior-design-service
              const slug =
                firstService && typeof firstService.id === "string"
                  ? firstService.id
                  : firstService
                  ? String(firstService.id)
                  : "interior-design-service";
              router.push(`/services/${slug}`);
            }}
          >
            {/* Image */}
            <div className="relative w-full h-[250px] sm:h-[280px] md:h-[300px] lg:h-[320px] xl:h-[350px]">
              <Image
                src={
                  firstService?.image ||
                  "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&h=600&fit=crop"
                }
                alt={firstService?.title || "Interior Design"}
                fill
                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-black/40 transition-all duration-500 ease-in-out group-hover:from-black/70 group-hover:via-black/50 group-hover:to-black/30" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col p-4 sm:p-5 md:p-6">
              {/* Title - Always at top */}
              <div className="mb-auto">
                <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white mb-2 sm:mb-3 transition-all duration-500 ease-in-out">
                  {firstService?.title || "Interior Design"}
                </h3>
              </div>

              {/* Description - Moves to center on hover */}
              <div className="flex-1 flex items-center justify-center">
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed line-clamp-2 sm:line-clamp-3 transition-all duration-500 ease-in-out group-hover:text-white group-hover:line-clamp-none">
                  {firstService?.description ||
                    "Explore our Ecowave Service categories and let us handle the complexities while you enjoy the benefits of property ownership."}
                </p>
              </div>

              {/* Button - Appears at bottom on hover */}
              <div className="mt-auto opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                <Button
                  variant="primary"
                  size="sm"
                  className="bg-[#3DB246] cursor-pointer hover:bg-[#16a34a] text-white rounded-lg px-3 sm:px-4 py-2 w-full text-xs sm:text-sm font-medium"
                >
                  Learn More{" "}
                  <svg
                    width="24"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="inline-block ml-1"
                  >
                    <path
                      d="M12 4L10.59 5.41L16.17 11H4V13H16.17L10.59 18.59L12 20L20 12L12 4Z"
                      fill="white"
                    />
                  </svg>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Service Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 md:col-span-1 lg:col-span-2 gap-4 sm:gap-5 md:gap-6">
          {remainingServices.map((service) => (
            <div
              key={service.id}
              className="relative group rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ease-in-out hover:scale-105 h-[200px] sm:h-[220px] md:h-[240px] lg:h-[260px] xl:h-[280px]"
              onClick={() => {
                const slug =
                  typeof service.id === "string"
                    ? service.id
                    : String(service.id);
                router.push(`/services/${slug}`);
              }}
            >
              {/* Image with Dark Overlay */}
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-black/40 transition-all duration-500 ease-in-out group-hover:from-black/70 group-hover:via-black/50 group-hover:to-black/30" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col p-3 sm:p-4 md:p-5 lg:p-6">
                {/* Title - Always at top */}
                <div className="mb-auto">
                  <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white mb-2 sm:mb-3 transition-all duration-500 ease-in-out">
                    {service.title}
                  </h3>
                </div>

                {/* Description - Moves to center on hover */}
                <div className="flex-1 flex items-center justify-center">
                  <p className="text-xs sm:text-sm text-white/90 leading-relaxed line-clamp-2 sm:line-clamp-3 transition-all duration-500 ease-in-out group-hover:text-white group-hover:line-clamp-none">
                    {service.description}
                  </p>
                </div>

                {/* Button - Appears at bottom on hover */}
                <div className="mt-auto opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out transform translate-y-4 group-hover:translate-y-0">
                  <Button
                    variant="primary"
                    size="sm"
                    className="bg-[#3DB246] cursor-pointer hover:bg-[#16a34a] text-white rounded-lg px-3 sm:px-4 py-2 w-full text-xs sm:text-sm font-medium"
                  >
                    Learn More{" "}
                    <svg
                      width="24"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="inline-block ml-1"
                    >
                      <path
                        d="M12 4L10.59 5.41L16.17 11H4V13H16.17L10.59 18.59L12 20L20 12L12 4Z"
                        fill="white"
                      />
                    </svg>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OtherServices;
