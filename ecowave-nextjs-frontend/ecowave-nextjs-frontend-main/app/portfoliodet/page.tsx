import ServiceHero from "@/components/ui/ServiceHero";
import ProjectDetails from "@/sections/portfoliodet/ProjectDetails";
import ImageGallery from "@/sections/portfoliodet/ImageGallery";
import ProjectOverview from "@/sections/portfoliodet/ProjectOverview";
import KeyFeatures from "@/sections/portfoliodet/KeyFeatures";
import VideoSection from "@/sections/portfoliodet/VideoSection";
import SeeMoreProjects from "@/sections/portfoliodet/SeeMoreProjects";

const page = () => {
    const projectData = {
        client: "Tasmia Khan",
        time: "2024",
        area: "1728 Sft",
        location: "Gulshan"
    };

    const galleryImages = [
        { src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop", alt: "Exterior View" },
        { src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&h=600&fit=crop", alt: "Living Room" },
        { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop", alt: "Pool View" },
        { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop", alt: "Dining Area" },
        { src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop", alt: "Kitchen" },
        { src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop", alt: "Bedroom" },
        { src: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&h=600&fit=crop", alt: "Bathroom" },
        { src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&h=600&fit=crop", alt: "Terrace" },
    ];

    const projectOverview = "This cutting-edge tech campus redefines the modern workplace. The design prioritizes employee wellbeing through abundant natural light, biophilic design elements, and flexible collaborative spaces. Green rooftop terraces provide outdoor meeting areas and urban gardens. The building achieves LEED Platinum certification through innovative sustainable systems including solar panels, rainwater harvesting, and advanced HVAC systems.";

    const keyFeatures = [
        { text: "LEED Platinum certified", borderColor: "gray" as const },
        { text: "Advanced air filtration systems", borderColor: "green" as const },
        { text: "Flexible collaborative workspaces", borderColor: "gray" as const },
        { text: "LEED Platinum certified", borderColor: "green" as const },
        { text: "Electric vehicle charging stations", borderColor: "gray" as const },
        { text: "Flexible collaborative workspaces", borderColor: "green" as const },
        { text: "Rooftop gardens and terraces", borderColor: "gray" as const },
        { text: "Expansive oceanfront terrace for outdoor entertaining", borderColor: "green" as const },
        { text: "On-site fitness center and cafe", borderColor: "gray" as const },
        { text: "Electric vehicle charging stations", borderColor: "green" as const },
    ];

    return (
        <div className="mt-20">
            <ServiceHero
               
                title="About EcoWave"
                description="We are passionate about creating sustainable, beautiful spaces that harmonize with nature. Our commitment to eco-friendly design solutions makes us leaders in green architecture."
                buttonText="Get In Touch"
                buttonHref="/contact"
                backgroundImage="/images/about/about1.png"
                overlayOpacity={40}
                height={{
                    mobile: "500px",
                    tablet: "600px",
                    desktop: "700px"
                }}
            />

            <div className="bg-[#EEEEEE]">
            <ProjectDetails data={projectData} />

            </div>
            
            
            
            <ImageGallery images={galleryImages} />
            
            <ProjectOverview description={projectOverview} />
            
            <KeyFeatures features={keyFeatures} />
            <VideoSection />
            <SeeMoreProjects />
        </div>
    );
};

export default page;