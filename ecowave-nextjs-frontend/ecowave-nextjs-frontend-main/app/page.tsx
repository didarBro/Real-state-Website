import Specialization from "@/sections/Home/specialization/Specialization";
import AboutUsSection from "../sections/Home/aboutUs/AboutUsSection";
import HeroSection from "../sections/Home/heroSection/HeroSection";
import HomeDecor from "../sections/Home/homeDecor/HomeDecor";
import PartnerSection from "../sections/Home/partnerSection/PartnetSection";
import TestimonialSection from "../sections/Home/testimonialSection/TestimonialSection";
import ProductSection from "@/sections/Home/portfolio/PortfolioSection";
import TeamMembersSection from "@/sections/Home/teamMembers/TeamMembersSection";
import { getFeaturedProjectsCached } from "@/lib/api/services";

const Home = async () => {
  // Fetch featured portfolio projects
  const featuredProjects = await getFeaturedProjectsCached();

  return (
    <div className="dark:bg-white">
      <HeroSection />
      <AboutUsSection />
      <Specialization />
      <ProductSection products={featuredProjects} />
      <HomeDecor />
      <PartnerSection />
      <TeamMembersSection />
      <TestimonialSection />
    </div>
  );
};

export default Home;
