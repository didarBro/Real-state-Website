import React from "react";
import ServiceHero from "@/components/ui/ServiceHero";
import type { Blog } from "@/types/blog.types";

interface DetHeroProps {
  blog: Blog;
}

const DetHero: React.FC<DetHeroProps> = ({ blog }) => {
  return (
    <div>
      <ServiceHero
        title={blog.title}
        textAlign="center"
        backgroundImage={
          blog.hero_image ||
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
        }
        overlayOpacity={20}
        buttonText=""
      />
    </div>
  );
};

export default DetHero;
