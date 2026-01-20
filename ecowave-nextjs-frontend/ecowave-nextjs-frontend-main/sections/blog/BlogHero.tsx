import React from "react";
import ServiceHero from "@/components/ui/ServiceHero";
const BlogHero = () => {
  return (
    <div>
      <ServiceHero
        title="Insights & Ideas from Ecowave"
        description="Explore practical insights, industry updates, and expert thoughts on interior design, project management, and sustainable space planning."
        buttonText="Start a Project"
        buttonHref="/contact"
        backgroundImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
        overlayOpacity={20}
      />
    </div>
  );
};

export default BlogHero;
