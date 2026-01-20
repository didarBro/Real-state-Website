import BannerSection from "@/sections/ar-ismaiel-parvez/BannerSection";
import JourneySection from "@/sections/ar-ismaiel-parvez/JourneySection";
import ProductsSection from "@/sections/ar-ismaiel-parvez/ProductsSection";
import {
  getFeaturedProjectsCached,
  getCompanyOwnerHonorsCached,
} from "@/lib/api/services";
import Honored from "@/sections/ar-ismaiel-parvez/Honored";
import Media from "@/sections/ar-ismaiel-parvez/Media";

const page = async () => {
  // Fetch featured projects and company owner honors from API with caching (1 hour revalidation)
  let featuredProjects: any[] = [];
  let companyOwnerHonors: any[] = [];

  try {
    featuredProjects = await getFeaturedProjectsCached();
  } catch (error) {
    console.error("Error fetching featured projects:", error);
    // Continue with empty array if API fails
  }

  try {
    companyOwnerHonors = await getCompanyOwnerHonorsCached();
    console.log(companyOwnerHonors, "companyOwnerHonors");
  } catch (error) {
    console.error("Error fetching company owner honors:", error);
    // Continue with empty array if API fails
  }

  console.log(companyOwnerHonors, "companyOwnerHonors check data");

  return (
    <>
      <div className="min-h-screen container mx-auto max-w-container  px-6  md:px-10  pt-28 md:pt-32">
        <BannerSection />
        <JourneySection />
        <ProductsSection
          products={featuredProjects}
          borderColor="border-[#E4E4E4]"
        />
      </div>
      <Honored honors={companyOwnerHonors} />
      <Media />
    </>
  );
};

export default page;
