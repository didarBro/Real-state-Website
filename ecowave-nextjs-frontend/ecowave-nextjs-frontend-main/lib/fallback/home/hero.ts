export interface HeroSlide {
  title: string;
  description: string;
  backgroundImage: string;
  buttonText?: string;
  buttonHref?: string;
}

export const heroFallback: HeroSlide[] = [
  {
    title: "Ecowave Transforming Spaces with Sustainable Design Excellence",
    description:
      "At Ecowave, we design interiors that balance style, function, and sustainability creating beautiful spaces that feel natural and intentional.",
    backgroundImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop",
    buttonText: "Start a Project",
    buttonHref: "/contact",
  },
  {
    title: "Innovative Interior Solutions for Modern Living",
    description:
      "We create spaces that inspire, function beautifully, and leave a positive legacy for future generations through innovative design and sustainable practices.",
    backgroundImage:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&h=1080&fit=crop",
    buttonText: "Explore Our Work",
    buttonHref: "/portfolio",
  },
  {
    title: "Your Vision, Our Expertise, Exceptional Results",
    description:
      "Partner with us to transform your space into a masterpiece of design excellence, where every detail reflects your unique style and values.",
    backgroundImage:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920&h=1080&fit=crop",
    buttonText: "Get In Touch",
    buttonHref: "/contact",
  },
] as const;
