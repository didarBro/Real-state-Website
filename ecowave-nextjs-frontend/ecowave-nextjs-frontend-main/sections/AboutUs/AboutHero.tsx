import ServiceHero from "@/components/ui/ServiceHero";

const AboutHero = () => {
  return (
    <ServiceHero
      title="Designing Inspiring Spaces with Purpose"
      description="Ecowave is a creative interior design consultancy focused on delivering spaces that resonate with comfort, function, and environmental consciousness. Our approach merges artistic design, practical planning, and sustainable principles to create environments that enhance how people live and work."
      buttonText="Get In Touch"
      buttonHref="/contact"
      backgroundImage="/images/about/about1.png"
      overlayOpacity={40}
      height={{
        mobile: "450px",
        tablet: "650px",
        desktop: "800px",
      }}
    />
  );
};

export default AboutHero;
