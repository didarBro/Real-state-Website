import mongoose from "mongoose";
import config from "../config";
import { Project, ProjectItem } from "../modules/project/project.model";
import {
  Specialization,
  SpecializationImage,
} from "../modules/specialization/specialization.model";
import {
  AboutUs,
  AboutUsImage,
  AboutUsFeature,
} from "../modules/about-us/about-us.model";
import { Client } from "../modules/client/client.model";
import { Partner } from "../modules/partner/partner.model";
import { PortfolioProject } from "../modules/portfolio/portfolio.model";
import { PortfolioType } from "../modules/portfolio/portfolio-type.model";
import {
  Experience,
  ProjectStat,
  Follower,
  Award,
} from "../modules/statistic/statistic.model";
import { TeamMember } from "../modules/team-member/team-member.model";
import { InteriorDesignServiceModel } from "../modules/interior-design-service/interior-design-service.model";
import {
  ContactInfo,
  ContactFormSubmission,
} from "../modules/contracct-info/contracct-info.model";
import { BlogModel } from "../modules/blog/blog.model";
import slugify from "slugify";

// Seed data for Projects
const projectSeedData = [
  {
    heading: "Our Featured Projects",
    description:
      "Explore our portfolio of innovative and sustainable projects that make a difference.",
    projects: [
      {
        imageUrl:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
        title: "Sustainable Energy Solutions",
        description:
          "Revolutionary solar energy project that powers entire communities with clean, renewable energy.",
        order: 0,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800",
        title: "Green Building Initiative",
        description:
          "Eco-friendly construction project featuring sustainable materials and energy-efficient design.",
        order: 1,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800",
        title: "Waste Management System",
        description:
          "Comprehensive waste reduction and recycling program that transforms communities.",
        order: 2,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
        title: "Urban Forestation",
        description:
          "Large-scale tree planting initiative that improves air quality and urban biodiversity.",
        order: 3,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800",
        title: "Water Conservation Program",
        description:
          "Advanced water management systems that reduce consumption and promote sustainable usage.",
        order: 4,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800",
        title: "Carbon Neutral Initiative",
        description:
          "Comprehensive carbon offset programs that help organizations achieve net-zero emissions.",
        order: 5,
      },
    ],
  },
  {
    heading: "Community Impact Projects",
    description:
      "Projects that directly benefit local communities and create lasting positive change.",
    projects: [
      {
        imageUrl:
          "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800",
        title: "Clean Water Access",
        description:
          "Providing clean drinking water to underserved communities through innovative filtration systems.",
        order: 0,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800",
        title: "Educational Programs",
        description:
          "Environmental education initiatives that empower the next generation of eco-warriors.",
        order: 1,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
        title: "Community Gardens",
        description:
          "Establishing urban gardens that provide fresh produce and promote sustainable living practices.",
        order: 2,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
        title: "Renewable Energy Training",
        description:
          "Training programs that teach communities how to implement and maintain renewable energy systems.",
        order: 3,
      },
    ],
  },
  {
    heading: "Innovation & Technology",
    description:
      "Cutting-edge technological solutions that drive environmental sustainability forward.",
    projects: [
      {
        imageUrl:
          "https://images.unsplash.com/photo-1511497584788-876760111969?w=800",
        title: "Smart Grid Systems",
        description:
          "Intelligent energy distribution networks that optimize power usage and reduce waste.",
        order: 0,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800",
        title: "IoT Environmental Monitoring",
        description:
          "Internet of Things solutions that track and manage environmental conditions in real-time.",
        order: 1,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800",
        title: "AI-Powered Waste Sorting",
        description:
          "Artificial intelligence systems that improve recycling efficiency and reduce contamination.",
        order: 2,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800",
        title: "Blockchain for Carbon Credits",
        description:
          "Transparent and secure carbon credit trading platform using blockchain technology.",
        order: 3,
      },
    ],
  },
  {
    heading: "Corporate Sustainability",
    description:
      "Helping businesses integrate sustainable practices into their operations and culture.",
    projects: [
      {
        imageUrl:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
        title: "ESG Strategy Development",
        description:
          "Comprehensive Environmental, Social, and Governance frameworks for corporate sustainability.",
        order: 0,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800",
        title: "Supply Chain Optimization",
        description:
          "Sustainable supply chain solutions that reduce environmental impact and improve efficiency.",
        order: 1,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800",
        title: "Corporate Carbon Footprint Reduction",
        description:
          "Tailored programs that help companies measure, reduce, and offset their carbon emissions.",
        order: 2,
      },
      {
        imageUrl:
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
        title: "Sustainable Office Solutions",
        description:
          "Transforming corporate offices into energy-efficient, environmentally friendly workspaces.",
        order: 3,
      },
    ],
  },
];

// Seed data for Specializations
const specializationSeedData = [
  {
    name: "Renewable Energy",
    description:
      "Expertise in solar, wind, and hydroelectric power solutions. We design and implement comprehensive renewable energy systems that reduce dependence on fossil fuels and lower carbon emissions.",
    order: 0,
    images: [
      {
        url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
        title: "Solar Panel Installation",
        description:
          "Large-scale solar panel installation providing clean energy to communities.",
        order: 0,
      },
      {
        url: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800",
        title: "Wind Energy Farm",
        description:
          "Wind turbines generating renewable electricity for sustainable power.",
        order: 1,
      },
      {
        url: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800",
        title: "Hydroelectric Power",
        description:
          "Hydroelectric systems harnessing water power for clean energy generation.",
        order: 2,
      },
    ],
  },
  {
    name: "Sustainable Architecture",
    description:
      "Green building design and eco-friendly construction practices. We create buildings that minimize environmental impact while maximizing energy efficiency and occupant comfort.",
    order: 1,
    images: [
      {
        url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
        title: "Green Building Design",
        description:
          "Modern sustainable architecture featuring energy-efficient design principles.",
        order: 0,
      },
      {
        url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800",
        title: "Eco-Friendly Materials",
        description:
          "Construction using sustainable and recycled materials for minimal environmental impact.",
        order: 1,
      },
      {
        url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800",
        title: "LEED Certified Buildings",
        description:
          "Buildings achieving LEED certification for sustainable construction excellence.",
        order: 2,
      },
    ],
  },
  {
    name: "Waste Management",
    description:
      "Comprehensive waste reduction, recycling, and circular economy solutions. We help organizations minimize waste, maximize recycling, and create sustainable waste management systems.",
    order: 2,
    images: [
      {
        url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800",
        title: "Recycling Facility",
        description:
          "Advanced recycling systems processing waste materials efficiently.",
        order: 0,
      },
      {
        url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
        title: "Waste Sorting System",
        description:
          "Automated waste sorting technology improving recycling rates.",
        order: 1,
      },
      {
        url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
        title: "Composting Program",
        description:
          "Organic waste composting systems creating valuable soil amendments.",
        order: 2,
      },
    ],
  },
  {
    name: "Water Conservation",
    description:
      "Water treatment, conservation, and sustainable water management systems. We develop solutions that ensure clean water access while promoting responsible water usage and conservation.",
    order: 3,
    images: [
      {
        url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800",
        title: "Water Treatment Plant",
        description:
          "Advanced water treatment facilities providing clean, safe drinking water.",
        order: 0,
      },
      {
        url: "https://images.unsplash.com/photo-1511497584788-876760111969?w=800",
        title: "Rainwater Harvesting",
        description:
          "Rainwater collection systems for sustainable water resource management.",
        order: 1,
      },
      {
        url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800",
        title: "Water Conservation Systems",
        description:
          "Efficient water management systems reducing consumption and waste.",
        order: 2,
      },
    ],
  },
  {
    name: "Environmental Consulting",
    description:
      "Strategic environmental planning and sustainability consulting services. We provide expert guidance to help organizations develop and implement effective environmental strategies.",
    order: 4,
    images: [
      {
        url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800",
        title: "Environmental Assessment",
        description:
          "Comprehensive environmental impact assessments for sustainable development.",
        order: 0,
      },
      {
        url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800",
        title: "Sustainability Planning",
        description:
          "Strategic sustainability planning sessions developing long-term environmental goals.",
        order: 1,
      },
      {
        url: "https://images.unsplash.com/photo-1511497584788-876760111969?w=800",
        title: "Compliance Consulting",
        description:
          "Expert guidance on environmental regulations and compliance requirements.",
        order: 2,
      },
    ],
  },
  {
    name: "Carbon Footprint Reduction",
    description:
      "Solutions to measure, reduce, and offset carbon emissions. We help organizations understand their carbon impact and implement strategies to achieve carbon neutrality.",
    order: 5,
    images: [
      {
        url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
        title: "Carbon Measurement",
        description:
          "Advanced tools for accurately measuring and tracking carbon emissions.",
        order: 0,
      },
      {
        url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
        title: "Emission Reduction",
        description:
          "Strategies and technologies for reducing carbon emissions effectively.",
        order: 1,
      },
      {
        url: "https://images.unsplash.com/photo-1511497584788-876760111969?w=800",
        title: "Carbon Offset Programs",
        description:
          "Comprehensive carbon offset programs achieving net-zero emissions.",
        order: 2,
      },
    ],
  },
];

// Seed Projects
const seedProjects = async (): Promise<void> => {
  try {
    // Clear existing projects
    await Project.deleteMany({});
    await ProjectItem.deleteMany({});
    console.log("Cleared existing projects and project items");

    // Create projects with their items
    for (const projectData of projectSeedData) {
      // Create project first (without items initially)
      const project = await Project.create({
        heading: projectData.heading,
        description: projectData.description,
        projects: [],
      });

      // Create project items with projectId
      const projectItems = await ProjectItem.insertMany(
        projectData.projects.map((item) => ({
          imageUrl: item.imageUrl,
          title: item.title,
          description: item.description,
          order: item.order,
          projectId: project._id,
        }))
      );

      // Update project with project items
      project.projects = projectItems.map((item) => item._id);
      await project.save();

      console.log(
        `Created project: ${project.heading} with ${projectItems.length} items`
      );
    }

    console.log("✅ Projects seeded successfully");
  } catch (error) {
    console.error("❌ Error seeding projects:", error);
    throw error;
  }
};

// Seed data for About Us
const aboutUsSeedData = {
  heading: "About EcoWeb",
  description:
    "We are a leading environmental solutions company dedicated to creating a sustainable future. With years of experience and a passionate team, we work tirelessly to develop innovative solutions that address the world's most pressing environmental challenges. Our mission is to empower communities and businesses to make a positive impact on the planet through cutting-edge technology and sustainable practices.",
  images: [
    {
      url: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200",
      title: "Team Working on Sustainable Projects",
      alt: "Our team working on sustainable projects",
      order: 0,
    },
    {
      url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
      title: "Green Energy Solutions",
      alt: "Green energy solutions in action",
      order: 1,
    },
    {
      url: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200",
      title: "Sustainable Community Development",
      alt: "Sustainable community development",
      order: 2,
    },
    {
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
      title: "Environmental Innovation",
      alt: "Innovative environmental solutions",
      order: 3,
    },
    {
      url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200",
      title: "Clean Technology",
      alt: "Clean technology in action",
      order: 4,
    },
  ],
  features: [
    {
      icon: "🌱",
      title: "Sustainable Solutions",
      description:
        "We develop innovative solutions that promote environmental sustainability and reduce ecological impact.",
      order: 0,
    },
    {
      icon: "🤝",
      title: "Expert Team",
      description:
        "Our team consists of experienced professionals passionate about creating a better future for our planet.",
      order: 1,
    },
    {
      icon: "🌍",
      title: "Global Impact",
      description:
        "We work with communities and businesses worldwide to create meaningful environmental change.",
      order: 2,
    },
    {
      icon: "💡",
      title: "Innovation First",
      description:
        "We leverage cutting-edge technology and creative thinking to solve complex environmental challenges.",
      order: 3,
    },
    {
      icon: "♻️",
      title: "Circular Economy",
      description:
        "We promote circular economy principles to minimize waste and maximize resource efficiency.",
      order: 4,
    },
    {
      icon: "🌿",
      title: "Community Engagement",
      description:
        "We actively engage with local communities to create sustainable solutions that benefit everyone.",
      order: 5,
    },
  ],
};

// Seed data for Clients
const clientSeedData = [
  {
    title: "Exceptional Service and Results",
    description:
      "EcoWeb transformed our company's environmental impact. Their sustainable solutions not only reduced our carbon footprint by 40% but also saved us significant operational costs. The team is professional, knowledgeable, and truly committed to making a difference.",
    rating: 5,
    authorName: "Sarah Johnson",
    authorRole: "CEO, GreenTech Industries",
    authorImage:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  },
  {
    title: "Outstanding Environmental Solutions",
    description:
      "Working with EcoWeb has been a game-changer for our organization. Their innovative approach to waste management and renewable energy integration exceeded all our expectations. Highly recommend their services!",
    rating: 5,
    authorName: "Michael Chen",
    authorRole: "Director of Sustainability, Urban Development Corp",
    authorImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
  },
  {
    title: "Professional and Reliable Partner",
    description:
      "EcoWeb helped us implement comprehensive environmental strategies that aligned perfectly with our business goals. Their expertise in sustainable architecture and green building practices is unmatched. Excellent communication throughout the project.",
    rating: 5,
    authorName: "Emily Rodriguez",
    authorRole: "Project Manager, Sustainable Builders Ltd",
    authorImage:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
  },
  {
    title: "Transformative Environmental Impact",
    description:
      "The team at EcoWeb delivered exceptional results on our water conservation project. Their solutions were innovative, cost-effective, and have made a significant positive impact on our community. We're already planning our next collaboration.",
    rating: 5,
    authorName: "David Thompson",
    authorRole: "Community Development Coordinator",
    authorImage:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
  },
  {
    title: "Exceeded Expectations",
    description:
      "EcoWeb's environmental consulting services helped us navigate complex sustainability challenges with ease. Their strategic approach and deep industry knowledge were invaluable. The results speak for themselves - we've achieved our sustainability targets ahead of schedule.",
    rating: 5,
    authorName: "Lisa Anderson",
    authorRole: "Sustainability Officer, Global Manufacturing Inc",
    authorImage:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
  },
  {
    title: "Innovative and Sustainable Solutions",
    description:
      "We partnered with EcoWeb for our renewable energy transition, and they delivered beyond our expectations. Their solar and wind energy solutions have not only reduced our environmental impact but also improved our bottom line. Truly a win-win partnership.",
    rating: 5,
    authorName: "James Wilson",
    authorRole: "Operations Director, Energy Solutions Group",
    authorImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
  },
  {
    title: "Outstanding Waste Management Program",
    description:
      "EcoWeb's circular economy approach revolutionized our waste management processes. We've achieved zero waste to landfill and created new revenue streams from recycled materials. Their team is knowledgeable, responsive, and truly passionate about sustainability.",
    rating: 5,
    authorName: "Maria Garcia",
    authorRole: "Environmental Manager, Retail Chain Corp",
    authorImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
  },
  {
    title: "Comprehensive Environmental Strategy",
    description:
      "EcoWeb provided us with a comprehensive environmental strategy that addressed all aspects of our operations. From carbon footprint reduction to sustainable sourcing, their holistic approach has transformed how we do business. Highly professional and results-driven.",
    rating: 5,
    authorName: "Robert Kim",
    authorRole: "Chief Sustainability Officer, Tech Innovations Ltd",
    authorImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
  },
];

// Seed data for Partners - Using real company logos
const partnerSeedData = [
  {
    title: "Google",
    image: "https://cdn.simpleicons.org/google/4285F4",
  },
  {
    title: "Facebook",
    image: "https://cdn.simpleicons.org/facebook/1877F2",
  },
  {
    title: "Microsoft",
    image: "https://cdn.simpleicons.org/microsoft/00A4EF",
  },
  {
    title: "Apple",
    image: "https://cdn.simpleicons.org/apple/000000",
  },
  {
    title: "Amazon",
    image: "https://cdn.simpleicons.org/amazon/FF9900",
  },
  {
    title: "Tesla",
    image: "https://cdn.simpleicons.org/tesla/CC0000",
  },
  {
    title: "IBM",
    image: "https://cdn.simpleicons.org/ibm/006699",
  },
  {
    title: "Intel",
    image: "https://cdn.simpleicons.org/intel/0071C5",
  },
  {
    title: "Samsung",
    image: "https://cdn.simpleicons.org/samsung/1428A0",
  },
  {
    title: "Sony",
    image: "https://cdn.simpleicons.org/sony/000000",
  },
  {
    title: "Adobe",
    image: "https://cdn.simpleicons.org/adobe/FF0000",
  },
  {
    title: "Oracle",
    image: "https://cdn.simpleicons.org/oracle/F80000",
  },
];

// Seed Specializations
const seedSpecializations = async (): Promise<void> => {
  try {
    // Clear existing specializations
    await Specialization.deleteMany({});
    await SpecializationImage.deleteMany({});
    console.log("Cleared existing specializations and images");

    // Create specializations with their images
    for (const specData of specializationSeedData) {
      // Create specialization first (without images initially)
      const specialization = await Specialization.create({
        name: specData.name,
        description: specData.description,
        order: specData.order,
        images: [],
      });

      // Create images with specializationId
      const images = await SpecializationImage.insertMany(
        specData.images.map((image) => ({
          url: image.url,
          title: image.title,
          description: image.description,
          order: image.order,
          specializationId: specialization._id,
        }))
      );

      // Update specialization with images
      specialization.images = images.map((image) => image._id);
      await specialization.save();

      console.log(
        `Created specialization: ${specialization.name} with ${images.length} images`
      );
    }

    console.log(`✅ Created ${specializationSeedData.length} specializations`);
  } catch (error) {
    console.error("❌ Error seeding specializations:", error);
    throw error;
  }
};

// Seed About Us
const seedAboutUs = async (): Promise<void> => {
  try {
    // Clear existing about us data
    await AboutUs.deleteMany({});
    await AboutUsImage.deleteMany({});
    await AboutUsFeature.deleteMany({});
    console.log("Cleared existing about us data");

    // Create about us first (without images and features initially)
    const aboutUs = await AboutUs.create({
      heading: aboutUsSeedData.heading,
      description: aboutUsSeedData.description,
      images: [],
      features: [],
    });

    // Create images with aboutUsId
    const images = await AboutUsImage.insertMany(
      aboutUsSeedData.images.map((image) => ({
        url: image.url,
        title: image.title,
        alt: image.alt,
        order: image.order,
        aboutUsId: aboutUs._id,
      }))
    );

    // Create features with aboutUsId
    const features = await AboutUsFeature.insertMany(
      aboutUsSeedData.features.map((feature) => ({
        icon: feature.icon,
        title: feature.title,
        description: feature.description,
        order: feature.order,
        aboutUsId: aboutUs._id,
      }))
    );

    // Update about us with images and features
    aboutUs.images = images.map((image) => image._id);
    aboutUs.features = features.map((feature) => feature._id);
    await aboutUs.save();

    console.log(
      `✅ Created about us: ${aboutUs.heading} with ${images.length} images and ${features.length} features`
    );
  } catch (error) {
    console.error("❌ Error seeding about us:", error);
    throw error;
  }
};

// Seed Clients
const seedClients = async (): Promise<void> => {
  try {
    // Clear existing clients
    await Client.deleteMany({});
    console.log("Cleared existing clients");

    // Insert clients
    await Client.insertMany(clientSeedData);
    console.log(`✅ Created ${clientSeedData.length} clients`);
  } catch (error) {
    console.error("❌ Error seeding clients:", error);
    throw error;
  }
};

// Seed Partners
const seedPartners = async (): Promise<void> => {
  try {
    // Clear existing partners
    await Partner.deleteMany({});
    console.log("Cleared existing partners");

    // Insert partners
    await Partner.insertMany(partnerSeedData);
    console.log(`✅ Created ${partnerSeedData.length} partners`);
  } catch (error) {
    console.error("❌ Error seeding partners:", error);
    throw error;
  }
};

// Seed data for Portfolio Types
const portfolioTypeSeedData = [
  {
    name: "Commercial",
    slug: "commercial",
  },
  {
    name: "Residential",
    slug: "residential",
  },
  {
    name: "Interior",
    slug: "interior",
  },
  {
    name: "Urban Planning",
    slug: "urban-planning",
  },
  {
    name: "Renovation",
    slug: "renovation",
  },
];

// Seed data for Portfolio Projects
const portfolioProjectSeedData = [
  {
    title: "Modern Tech Campus Headquarters",
    type: "Commercial",
    projectType: "Office Building",
    description:
      "An innovative workspace designed to foster creativity and collaboration with sustainable features.",
    location: "Gulshan, Dhaka",
    hero_image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&auto=format&fit=crop",
    year: "2024",
    area: "50000 sq ft",
    client: "Tasmia Khan",
    projectOverview:
      "This cutting-edge tech campus redefines the modern workplace. The design prioritizes employee wellbeing through abundant natural light, biophilic design elements, and flexible collaborative spaces. Green rooftop terraces provide outdoor meeting areas and urban gardens. The building achieves LEED Platinum certification through innovative sustainable systems including solar panels, rainwater harvesting, and advanced HVAC systems.",
    keyFeatures: [
      {
        title: "LEED Platinum certified",
        bulletPoints: [
          "AI in Diagnostic Imaging",
          "Advanced Technology Integration",
          "Sustainable Design Features",
        ],
      },
      {
        title: "Amenities",
        bulletPoints: [
          "Flexible collaborative workspaces",
          "Electric vehicle charging stations",
          "Rooftop gardens and terraces",
          "On-site fitness center and cafe",
        ],
      },
      {
        title: "Technology",
        bulletPoints: [
          "Advanced air filtration systems",
          "Solar panel integration",
          "Smart building automation",
        ],
      },
    ],
    duration: "6-12 Weeks",
    images: [
      {
        beforeImage: {
          url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop",
        },
        afterImage: {
          url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&auto=format&fit=crop",
        },
      },
      {
        beforeImage: {
          url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop",
        },
        afterImage: {
          url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&auto=format&fit=crop",
        },
      },
    ],
    testimonial: {
      title: "Innovative Workspace Design",
      description:
        "EcoWeb transformed our office into a sustainable and inspiring workspace. The design perfectly balances functionality with environmental responsibility, creating an environment where our team thrives.",
      videos: [
        {
          videoUrl:
            "https://www.youtube.com/embed/UZUmQbKbSf0?si=39ftEtzl4DQ1xHRG",
          thumbnail_url:
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=300&fit=crop&auto=format",
        },
        {
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?si=example123",
          thumbnail_url:
            "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop&auto=format",
        },
      ],
    },
  },
  {
    title: "Luxury Residential Complex",
    type: "Residential",
    projectType: "Apartment Building",
    description:
      "A sustainable residential complex featuring modern amenities and eco-friendly design principles.",
    location: "Banani, Dhaka",
    hero_image:
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=1200&auto=format&fit=crop",
    year: "2023",
    area: "75000 sq ft",
    client: "Green Living Developers",
    projectOverview:
      "This residential complex combines luxury living with environmental responsibility. Each unit features energy-efficient appliances, smart home technology, and private balconies with garden spaces. The building includes a community rooftop garden, rainwater collection system, and solar panels that provide 30% of the building's energy needs.",
    keyFeatures: [
      {
        title: "Energy Efficiency",
        bulletPoints: [
          "Energy-efficient design",
          "Smart home technology",
          "Solar panel integration",
        ],
      },
      {
        title: "Sustainable Features",
        bulletPoints: [
          "Community rooftop garden",
          "Rainwater harvesting system",
          "Private balconies with gardens",
        ],
      },
      {
        title: "Modern Amenities",
        bulletPoints: [
          "Electric vehicle charging stations",
          "Smart home automation",
          "Energy monitoring systems",
        ],
      },
    ],
    duration: "8-14 Weeks",
    images: [
      {
        beforeImage: {
          url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop",
        },
        afterImage: {
          url: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&auto=format&fit=crop",
        },
      },
      {
        beforeImage: {
          url: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&auto=format&fit=crop",
        },
        afterImage: {
          url: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&auto=format&fit=crop",
        },
      },
    ],
    testimonial: {
      title: "Sustainable Living Experience",
      description:
        "This project has transformed how we think about residential living. The sustainable features and modern design create a perfect balance between comfort and environmental responsibility.",
      videos: [
        {
          videoUrl:
            "https://www.youtube.com/embed/UZUmQbKbSf0?si=39ftEtzl4DQ1xHRG",
          thumbnail_url:
            "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=400&h=300&fit=crop&auto=format",
        },
      ],
    },
  },
  {
    title: "Contemporary Interior Design",
    type: "Interior",
    projectType: "Residential Interior",
    description:
      "A stunning interior transformation that combines luxury with sustainable materials and design.",
    location: "Dhanmondi, Dhaka",
    hero_image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&auto=format&fit=crop",
    year: "2024",
    area: "3500 sq ft",
    client: "Ahmed Rahman",
    projectOverview:
      "This interior design project showcases how luxury and sustainability can coexist beautifully. We used reclaimed wood, eco-friendly paints, and energy-efficient lighting throughout. The open-plan design maximizes natural light while creating flexible living spaces that adapt to the family's needs.",
    keyFeatures: [
      {
        title: "Sustainable Materials",
        bulletPoints: [
          "Reclaimed wood materials",
          "Eco-friendly paints and finishes",
          "Sustainable furniture selection",
        ],
      },
      {
        title: "Design Features",
        bulletPoints: [
          "Open-plan design",
          "Natural light optimization",
          "Energy-efficient LED lighting",
        ],
      },
      {
        title: "Smart Technology",
        bulletPoints: [
          "Smart home integration",
          "Automated lighting systems",
          "Climate control automation",
        ],
      },
    ],
    duration: "4-8 Weeks",
    images: [
      {
        beforeImage: {
          url: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop",
        },
        afterImage: {
          url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop",
        },
      },
      {
        beforeImage: {
          url: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&auto=format&fit=crop",
        },
        afterImage: {
          url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop",
        },
      },
    ],
    testimonial: {
      title: "Beautiful Transformation",
      description:
        "The team at EcoWeb transformed our home into a beautiful, sustainable living space. Every detail was carefully considered, and the result exceeded our expectations.",
      videos: [
        {
          videoUrl:
            "https://www.youtube.com/embed/UZUmQbKbSf0?si=39ftEtzl4DQ1xHRG",
          thumbnail_url:
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&auto=format",
        },
        {
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?si=example456",
          thumbnail_url:
            "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop&auto=format",
        },
      ],
    },
  },
  {
    title: "Urban Green Space Development",
    type: "Urban Planning",
    projectType: "Public Park",
    description:
      "A comprehensive urban planning project that creates green spaces and sustainable infrastructure.",
    location: "Uttara, Dhaka",
    hero_image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&auto=format&fit=crop",
    year: "2023",
    area: "150000 sq ft",
    client: "Dhaka City Corporation",
    projectOverview:
      "This urban planning initiative transformed a neglected area into a vibrant green space that serves the community. The project includes walking trails, native plant gardens, playgrounds, and sustainable water management systems. The design promotes biodiversity while providing recreational opportunities for all ages.",
    keyFeatures: [
      {
        title: "Green Spaces",
        bulletPoints: [
          "Native plant gardens",
          "Biodiversity promotion",
          "Community playgrounds",
        ],
      },
      {
        title: "Infrastructure",
        bulletPoints: [
          "Walking and cycling trails",
          "Solar-powered lighting",
          "Sustainable water management",
        ],
      },
      {
        title: "Water Management",
        bulletPoints: [
          "Rainwater collection ponds",
          "Efficient irrigation systems",
          "Stormwater management",
        ],
      },
    ],
    duration: "12-18 Weeks",
    images: [
      {
        beforeImage: {
          url: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&auto=format&fit=crop",
        },
        afterImage: {
          url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop",
        },
      },
      {
        beforeImage: {
          url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop",
        },
        afterImage: {
          url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&auto=format&fit=crop",
        },
      },
    ],
    testimonial: {
      title: "Community Impact",
      description:
        "This project has brought new life to our neighborhood. The green spaces and sustainable features have created a beautiful environment that everyone can enjoy.",
      videos: [
        {
          videoUrl:
            "https://www.youtube.com/embed/UZUmQbKbSf0?si=39ftEtzl4DQ1xHRG",
          thumbnail_url:
            "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop&auto=format",
        },
      ],
    },
  },
  {
    title: "Historic Building Renovation",
    type: "Renovation",
    projectType: "Heritage Restoration",
    description:
      "A careful renovation that preserves historic character while adding modern sustainable features.",
    location: "Old Dhaka",
    hero_image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop",
    year: "2024",
    area: "12000 sq ft",
    client: "Heritage Preservation Society",
    projectOverview:
      "This renovation project successfully balances historic preservation with modern sustainability. We carefully restored original architectural features while integrating energy-efficient systems, improved insulation, and sustainable materials. The building now serves as a model for sustainable heritage preservation.",
    keyFeatures: [
      {
        title: "Heritage Preservation",
        bulletPoints: [
          "Historic feature preservation",
          "Heritage-compliant restoration",
          "Period-appropriate materials",
        ],
      },
      {
        title: "Modern Upgrades",
        bulletPoints: [
          "Energy-efficient systems",
          "Improved insulation",
          "Solar panel installation",
        ],
      },
      {
        title: "Accessibility & Sustainability",
        bulletPoints: [
          "Modern accessibility features",
          "Sustainable material integration",
          "Smart building systems",
        ],
      },
    ],
    duration: "10-16 Weeks",
    images: [
      {
        beforeImage: {
          url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop",
        },
        afterImage: {
          url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop",
        },
      },
      {
        beforeImage: {
          url: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&auto=format&fit=crop",
        },
        afterImage: {
          url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&auto=format&fit=crop",
        },
      },
    ],
    testimonial: {
      title: "Preserving History",
      description:
        "EcoWeb managed to preserve the historic character of our building while making it sustainable and energy-efficient. The renovation exceeded all our expectations.",
      videos: [
        {
          videoUrl:
            "https://www.youtube.com/embed/UZUmQbKbSf0?si=39ftEtzl4DQ1xHRG",
          thumbnail_url:
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop&auto=format",
        },
        {
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?si=example789",
          thumbnail_url:
            "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=300&fit=crop&auto=format",
        },
      ],
    },
  },
  {
    title: "Eco-Friendly Retail Space",
    type: "Commercial",
    projectType: "Retail Store",
    description:
      "An eco-friendly retail space that showcases sustainable products and practices.",
    location: "Gulshan-2, Dhaka",
    hero_image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop",
    year: "2024",
    area: "8000 sq ft",
    client: "EcoMarket Retail",
    projectOverview:
      "This retail space was designed to showcase sustainable products while practicing what we preach. The design uses recycled materials, energy-efficient lighting, and a layout that maximizes natural light. The store includes a green wall, sustainable product displays, and educational areas about environmental impact.",
    keyFeatures: [
      {
        title: "Sustainable Construction",
        bulletPoints: [
          "Recycled material construction",
          "Energy-efficient lighting",
          "Waste reduction systems",
        ],
      },
      {
        title: "Green Features",
        bulletPoints: [
          "Living green wall",
          "Natural light optimization",
          "Sustainable product displays",
        ],
      },
      {
        title: "Educational Elements",
        bulletPoints: [
          "Educational spaces",
          "Interactive displays",
          "Sustainability workshops",
        ],
      },
    ],
    duration: "5-9 Weeks",
    images: [
      {
        beforeImage: {
          url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop",
        },
        afterImage: {
          url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop",
        },
      },
      {
        beforeImage: {
          url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop",
        },
        afterImage: {
          url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop",
        },
      },
    ],
    testimonial: {
      title: "Sustainable Shopping Experience",
      description:
        "Our new store perfectly represents our brand values. The sustainable design and eco-friendly features create an inspiring shopping environment.",
      videos: [
        {
          videoUrl:
            "https://www.youtube.com/embed/UZUmQbKbSf0?si=39ftEtzl4DQ1xHRG",
          thumbnail_url:
            "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop&auto=format",
        },
      ],
    },
  },
];

// Seed data for Statistics - Project related images
const experienceSeedData = [
  {
    title: "Years of Experience",
    experienceYear: 15,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop&auto=format",
  },
];

const projectStatSeedData = [
  {
    title: "Total Projects",
    projectNumbers: "250+",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&auto=format",
  },
  {
    title: "Project Taken",
    projectNumbers: "180+",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop&auto=format",
  },
  {
    title: "Follower",
    projectNumbers: "15K+",
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop&auto=format",
  },
  {
    title: "Award",
    projectNumbers: "35+",
    image:
      "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=300&fit=crop&auto=format",
  },
];

const followerSeedData = [
  {
    title: "Social Media Followers",
    followersNumbers: 12500,
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop&auto=format",
  },
];

const awardSeedData = [
  {
    title: "Awards Won",
    awardNumbers: 35,
    image:
      "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=300&fit=crop&auto=format",
  },
];

// Seed Statistics
const seedStatistics = async (): Promise<void> => {
  try {
    // Clear existing statistics
    await Experience.deleteMany({});
    await ProjectStat.deleteMany({});
    await Follower.deleteMany({});
    await Award.deleteMany({});
    console.log("Cleared existing statistics");

    // Insert experience
    await Experience.insertMany(experienceSeedData);
    console.log(`✅ Created ${experienceSeedData.length} experience statistic`);

    // Insert project stats
    await ProjectStat.insertMany(projectStatSeedData);
    console.log(`✅ Created ${projectStatSeedData.length} project statistic`);

    // Insert followers
    await Follower.insertMany(followerSeedData);
    console.log(`✅ Created ${followerSeedData.length} follower statistic`);

    // Insert awards
    await Award.insertMany(awardSeedData);
    console.log(`✅ Created ${awardSeedData.length} award statistic`);
  } catch (error) {
    console.error("❌ Error seeding statistics:", error);
    throw error;
  }
};

// Seed data for Team Members
const teamMemberSeedData = [
  {
    employeeName: "Sarah Johnson",
    designation: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    shortDescription:
      "Visionary leader with 20+ years of experience in environmental sustainability and business strategy.",
    facebook: "https://www.facebook.com/sarah.johnson",
    linkedin: "https://www.linkedin.com/in/sarah-johnson",
  },
  {
    employeeName: "Michael Chen",
    designation: "Chief Technology Officer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    shortDescription:
      "Expert in sustainable technology solutions and innovative environmental systems.",
    facebook: "https://www.facebook.com/michael.chen",
    linkedin: "https://www.linkedin.com/in/michael-chen",
  },
  {
    employeeName: "Emily Rodriguez",
    designation: "Head of Sustainability",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    shortDescription:
      "Passionate environmental scientist specializing in carbon reduction and circular economy.",
    facebook: "https://www.facebook.com/emily.rodriguez",
    linkedin: "https://www.linkedin.com/in/emily-rodriguez",
  },
  {
    employeeName: "David Thompson",
    designation: "Senior Architect",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    shortDescription:
      "Award-winning architect with expertise in green building design and sustainable construction.",
    facebook: "https://www.facebook.com/david.thompson",
    linkedin: "https://www.linkedin.com/in/david-thompson",
  },
  {
    employeeName: "Lisa Anderson",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    shortDescription:
      "Experienced project manager ensuring timely delivery of sustainable solutions.",
    facebook: "https://www.facebook.com/lisa.anderson",
    linkedin: "https://www.linkedin.com/in/lisa-anderson",
  },
  {
    employeeName: "James Wilson",
    designation: "Renewable Energy Specialist",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    shortDescription:
      "Expert in solar, wind, and hydroelectric power systems implementation.",
    facebook: "https://www.facebook.com/james.wilson",
    linkedin: "https://www.linkedin.com/in/james-wilson",
  },
  {
    employeeName: "Maria Garcia",
    designation: "Environmental Consultant",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    shortDescription:
      "Strategic consultant helping businesses achieve their sustainability goals.",
    facebook: "https://www.facebook.com/maria.garcia",
    linkedin: "https://www.linkedin.com/in/maria-garcia",
  },
  {
    employeeName: "Robert Kim",
    designation: "Water Management Expert",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    shortDescription:
      "Specialist in water conservation, treatment, and sustainable water management systems.",
    facebook: "https://www.facebook.com/robert.kim",
    linkedin: "https://www.linkedin.com/in/robert-kim",
  },
  {
    employeeName: "Jennifer Lee",
    designation: "Waste Management Coordinator",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400",
    shortDescription:
      "Leading waste reduction and recycling initiatives for sustainable communities.",
    facebook: "https://www.facebook.com/jennifer.lee",
    linkedin: "https://www.linkedin.com/in/jennifer-lee",
  },
  {
    employeeName: "Ahmed Hassan",
    designation: "Urban Planning Specialist",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    shortDescription:
      "Expert in sustainable urban development and green city planning.",
    facebook: "https://www.facebook.com/ahmed.hassan",
    linkedin: "https://www.linkedin.com/in/ahmed-hassan",
  },
];

// Seed data for Interior Design Service
const interiorDesignServiceSeedData = [
  {
    slug: "interior-design-service",
    hero: {
      title: "Transform Your Space with Style",
      description:
        "We create stunning interiors that reflect your personality, lifestyle, and vision. Our expert designers combine aesthetics, functionality, and sustainability to bring your dream space to life.",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&auto=format&fit=crop",
    },
    philosophy: {
      sectionLabel: "Our Philosophy",
      title: "Design That Inspires Living",
      description:
        "We believe interior design should balance aesthetics, comfort, and functionality. Every space is crafted to elevate daily living while reflecting individual taste. Our approach combines sustainable materials, innovative solutions, and timeless design principles to create environments that inspire and delight.",
    },
    stats: {
      interiorProjects: {
        count: 200,
        label: "Interior Projects",
        suffix: "+",
      },
      designAwards: {
        count: 15,
        label: "Design Awards",
        suffix: "+",
      },
      clientSatisfaction: {
        percentage: 98,
        label: "Client Satisfaction",
        suffix: "%",
      },
    },
    projects: [
      {
        id: "proj_001",
        title: "Luxury Penthouse",
        slug: "luxury-penthouse",
        description:
          "A high-end penthouse featuring premium materials, panoramic views, and sophisticated design elements that create an atmosphere of refined elegance.",
        image:
          "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&auto=format&fit=crop",
      },
      {
        id: "proj_002",
        title: "Modern Loft",
        slug: "modern-loft",
        description:
          "A minimalist loft with open layouts, contemporary finishes, and smart storage solutions that maximize space and functionality.",
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop",
      },
      {
        id: "proj_003",
        title: "Coastal Villa",
        slug: "coastal-villa",
        description:
          "A serene coastal villa designed to maximize natural light and airflow, featuring beach-inspired colors and sustainable materials.",
        image:
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop",
      },
      {
        id: "proj_004",
        title: "Urban Apartment",
        slug: "urban-apartment",
        description:
          "A compact urban apartment transformed into a spacious-feeling home through clever design and multifunctional furniture.",
        image:
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop",
      },
      {
        id: "proj_005",
        title: "Family Home",
        slug: "family-home",
        description:
          "A warm and inviting family home that balances style with practicality, creating spaces for both relaxation and activity.",
        image:
          "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&auto=format&fit=crop",
      },
      {
        id: "proj_006",
        title: "Contemporary Office",
        slug: "contemporary-office",
        description:
          "A modern workspace designed to foster creativity and collaboration with flexible layouts and inspiring design elements.",
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop",
      },
      {
        id: "proj_007",
        title: "Elegant Dining Room",
        slug: "elegant-dining-room",
        description:
          "A sophisticated dining space featuring elegant furnishings, ambient lighting, and timeless design that creates memorable dining experiences.",
        image:
          "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&auto=format&fit=crop",
      },
      {
        id: "proj_008",
        title: "Spa-Inspired Bathroom",
        slug: "spa-inspired-bathroom",
        description:
          "A luxurious bathroom retreat designed with spa-like features, natural materials, and serene aesthetics for ultimate relaxation.",
        image:
          "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&auto=format&fit=crop",
      },
    ],
    designPattern: {
      images: [
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&auto=format&fit=crop",
      ],
      clientCount: 150,
      patterns: [
        {
          title: "Minimalist Elegance",
          description:
            "Clean lines, neutral tones, and clutter-free environments that promote peace and tranquility.",
          duration: "1 week",
        },
        {
          title: "Luxury Comfort",
          description:
            "Rich textures, warm lighting, and premium finishes that create an atmosphere of opulence and relaxation.",
          duration: "1 month",
        },
        {
          title: "Sustainable Modern",
          description:
            "Eco-friendly materials and energy-efficient design that doesn't compromise on style or comfort.",
          duration: "2 weeks",
        },
        {
          title: "Scandinavian Simplicity",
          description:
            "Light-filled spaces with natural materials and functional design that celebrates simplicity and nature.",
          duration: "3 weeks",
        },
        {
          title: "Industrial Chic",
          description:
            "Raw materials, exposed structures, and urban aesthetics combined with modern comforts for a bold, contemporary look.",
          duration: "2-3 weeks",
        },
        {
          title: "Bohemian Eclectic",
          description:
            "Vibrant colors, mixed patterns, and global influences create a unique, personalized space full of character and warmth.",
          duration: "3-4 weeks",
        },
      ],
    },
    serviceSlugs: [
      "residential-design",
      "commercial-design",
      "renovation-services",
      "space-planning",
      "color-consultation",
      "furniture-selection",
      "lighting-design",
      "kitchen-design",
      "bathroom-design",
    ],
    feature: "true",
  },
];

// Seed Interior Design Service
const seedInteriorDesignService = async (): Promise<void> => {
  try {
    // Clear existing interior design service data
    await InteriorDesignServiceModel.deleteMany({});
    console.log("Cleared existing interior design service data");

    // Create interior design service
    await InteriorDesignServiceModel.create(interiorDesignServiceSeedData);
    console.log("✅ Created interior design service");
  } catch (error) {
    console.error("❌ Error seeding interior design service:", error);
    throw error;
  }
};

// Seed Team Members
const seedTeamMembers = async (): Promise<void> => {
  try {
    // Clear existing team members
    await TeamMember.deleteMany({});
    console.log("Cleared existing team members");

    // Insert team members
    await TeamMember.insertMany(teamMemberSeedData);
    console.log(`✅ Created ${teamMemberSeedData.length} team members`);
  } catch (error) {
    console.error("❌ Error seeding team members:", error);
    throw error;
  }
};

// Seed Portfolio
const seedPortfolio = async (): Promise<void> => {
  try {
    // Clear existing portfolio data
    await PortfolioProject.deleteMany({});
    await PortfolioType.deleteMany({});
    console.log("Cleared existing portfolio data");

    // Create portfolio types first
    const portfolioTypes = await PortfolioType.insertMany(
      portfolioTypeSeedData
    );
    console.log(`✅ Created ${portfolioTypes.length} portfolio types`);

    // Create a map of type names to slugs for easy lookup
    const typeSlugMap = new Map<string, string>();
    portfolioTypes.forEach((type) => {
      typeSlugMap.set(type.name, type.slug);
    });

    // Create portfolio projects
    const projects = [];
    for (let i = 0; i < portfolioProjectSeedData.length; i++) {
      const projectData = portfolioProjectSeedData[i];

      // Get the slug for the type
      const typeSlug =
        typeSlugMap.get(projectData.type) ||
        slugify(projectData.type, {
          lower: true,
          strict: true,
          trim: true,
        });

      // Generate slug from title and ensure uniqueness
      let projectSlug = slugify(projectData.title, {
        lower: true,
        strict: true,
        trim: true,
      });

      // Check if slug already exists and make it unique if needed
      let slugExists = await PortfolioProject.findOne({ slug: projectSlug });
      if (slugExists) {
        projectSlug = `${projectSlug}-${i + 1}`;
      }

      // Create project with slug
      const project = await PortfolioProject.create({
        title: projectData.title,
        slug: projectSlug,
        type: typeSlug,
        projectType: projectData.projectType,
        description: projectData.description,
        location: projectData.location,
        hero_image: projectData.hero_image,
        year: projectData.year,
        area: projectData.area,
        client: projectData.client,
        projectOverview: projectData.projectOverview,
        keyFeatures: projectData.keyFeatures,
        duration: projectData.duration,
        images: projectData.images,
        testimonial: projectData.testimonial,
      });

      projects.push(project);
      console.log(`Created portfolio project: ${project.title}`);
    }

    console.log(`✅ Created ${projects.length} portfolio projects`);
  } catch (error) {
    console.error("❌ Error seeding portfolio:", error);
    throw error;
  }
};

// Seed data for Blogs
const blogSeedData = [
  {
    slug: "sustainable-energy-solutions-for-future",
    title: "Sustainable Energy Solutions for the Future",
    introduction: {
      title: "The Future of Clean Energy",
      description:
        "As the world grapples with climate change, sustainable energy solutions have become more critical than ever. This comprehensive guide explores the latest innovations in renewable energy and how they're transforming our approach to power generation.",
    },
    descriptionSection: {
      title: "Revolutionary Energy Technologies",
      description:
        "From solar panels that can generate power even on cloudy days to wind turbines that are more efficient than ever, the renewable energy sector is experiencing unprecedented growth. We delve into the technologies that are making clean energy more accessible and affordable for everyone.",
    },
    publicationDate: new Date("2024-01-15"),
    category: "Renewable Energy",
    readingTime: 8,
    authorName: "Sarah Johnson",
    tableOfContents: [
      "Introduction to Sustainable Energy",
      "Solar Power Innovations",
      "Wind Energy Advancements",
      "Hydroelectric Solutions",
      "Energy Storage Technologies",
      "Future Outlook",
    ],
    hero_image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop",
    isPublished: true,
  },
  {
    slug: "green-building-design-principles",
    title: "Green Building Design Principles",
    introduction: {
      title: "Building for a Sustainable Tomorrow",
      description:
        "Green building design is revolutionizing the construction industry. Learn about the key principles that make buildings more energy-efficient, environmentally friendly, and healthier for occupants.",
    },
    descriptionSection: {
      title: "Core Principles of Sustainable Architecture",
      description:
        "Sustainable architecture goes beyond just using eco-friendly materials. It encompasses energy efficiency, water conservation, waste reduction, and creating healthy indoor environments. This article explores the fundamental principles that every green building should follow.",
    },
    publicationDate: new Date("2024-02-10"),
    category: "Sustainable Architecture",
    readingTime: 10,
    authorName: "Michael Chen",
    tableOfContents: [
      "What is Green Building?",
      "Energy Efficiency Strategies",
      "Water Conservation Methods",
      "Sustainable Materials",
      "Indoor Environmental Quality",
      "LEED Certification",
      "Case Studies",
    ],
    hero_image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&auto=format&fit=crop",
    isPublished: true,
  },
  {
    slug: "waste-management-circular-economy",
    title: "Waste Management and the Circular Economy",
    introduction: {
      title: "Transforming Waste into Resources",
      description:
        "The circular economy model is changing how we think about waste. Instead of the traditional linear 'take-make-dispose' approach, we're moving towards a system where waste becomes a valuable resource.",
    },
    descriptionSection: {
      title: "Implementing Circular Economy Principles",
      description:
        "From recycling and composting to upcycling and waste-to-energy technologies, there are numerous ways to implement circular economy principles. This guide provides practical strategies for businesses and individuals to reduce waste and create value from what was once considered trash.",
    },
    publicationDate: new Date("2024-03-05"),
    category: "Waste Management",
    readingTime: 7,
    authorName: "Emily Rodriguez",
    tableOfContents: [
      "Understanding Circular Economy",
      "Waste Reduction Strategies",
      "Recycling Best Practices",
      "Composting Solutions",
      "Waste-to-Energy Technologies",
      "Business Applications",
    ],
    hero_image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&auto=format&fit=crop",
    isPublished: true,
  },
  {
    slug: "water-conservation-techniques",
    title: "Water Conservation Techniques for Modern Living",
    introduction: {
      title: "Preserving Our Most Precious Resource",
      description:
        "Water scarcity is a growing concern worldwide. This article explores practical water conservation techniques that can be implemented in homes, businesses, and communities to ensure sustainable water usage.",
    },
    descriptionSection: {
      title: "Effective Water Conservation Methods",
      description:
        "From simple behavioral changes to advanced water-saving technologies, there are numerous ways to conserve water. We examine rainwater harvesting, greywater systems, efficient irrigation methods, and smart water management solutions that can significantly reduce water consumption.",
    },
    publicationDate: new Date("2024-03-20"),
    category: "Water Conservation",
    readingTime: 6,
    authorName: "David Thompson",
    tableOfContents: [
      "The Importance of Water Conservation",
      "Home Water-Saving Tips",
      "Rainwater Harvesting",
      "Greywater Systems",
      "Efficient Irrigation",
      "Industrial Water Management",
    ],
    hero_image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&auto=format&fit=crop",
    isPublished: true,
  },
  {
    slug: "carbon-footprint-reduction-guide",
    title: "A Complete Guide to Reducing Your Carbon Footprint",
    introduction: {
      title: "Taking Action Against Climate Change",
      description:
        "Reducing your carbon footprint is one of the most impactful ways to combat climate change. This comprehensive guide provides actionable steps for individuals and businesses to minimize their environmental impact.",
    },
    descriptionSection: {
      title: "Practical Steps for Carbon Reduction",
      description:
        "From transportation choices to energy consumption, every aspect of our lives contributes to our carbon footprint. Learn about carbon offset programs, renewable energy adoption, sustainable transportation, and lifestyle changes that can make a significant difference.",
    },
    publicationDate: new Date("2024-04-12"),
    category: "Carbon Reduction",
    readingTime: 9,
    authorName: "Lisa Anderson",
    tableOfContents: [
      "Understanding Carbon Footprint",
      "Transportation Choices",
      "Energy Consumption",
      "Diet and Food Choices",
      "Carbon Offset Programs",
      "Measuring Your Impact",
    ],
    hero_image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&auto=format&fit=crop",
    isPublished: true,
  },
  {
    slug: "solar-power-home-installation",
    title: "Solar Power: A Complete Home Installation Guide",
    introduction: {
      title: "Harnessing the Power of the Sun",
      description:
        "Solar power installation for homes has become more accessible and affordable than ever. This guide walks you through everything you need to know about installing solar panels on your home.",
    },
    descriptionSection: {
      title: "Everything You Need to Know About Solar Installation",
      description:
        "From understanding solar panel types and system sizing to finding the right installer and navigating incentives, this comprehensive guide covers all aspects of residential solar power installation. Learn about costs, savings, maintenance, and the environmental benefits of going solar.",
    },
    publicationDate: new Date("2024-05-01"),
    category: "Renewable Energy",
    readingTime: 12,
    authorName: "James Wilson",
    tableOfContents: [
      "Benefits of Solar Power",
      "Types of Solar Panels",
      "System Sizing and Design",
      "Installation Process",
      "Costs and Financing",
      "Incentives and Rebates",
      "Maintenance and Care",
    ],
    hero_image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&auto=format&fit=crop",
    isPublished: true,
  },
  {
    slug: "urban-forestry-community-benefits",
    title: "Urban Forestry: Benefits for Communities",
    introduction: {
      title: "Greening Our Cities",
      description:
        "Urban forestry is transforming cities around the world, providing environmental, social, and economic benefits. Discover how trees in urban areas are improving air quality, reducing temperatures, and enhancing quality of life.",
    },
    descriptionSection: {
      title: "The Many Benefits of Urban Trees",
      description:
        "Urban trees do more than just beautify our cities. They reduce air pollution, lower temperatures through shade and evapotranspiration, manage stormwater, increase property values, and provide habitat for wildlife. This article explores successful urban forestry programs and how communities can implement their own.",
    },
    publicationDate: new Date("2024-05-18"),
    category: "Urban Planning",
    readingTime: 8,
    authorName: "Maria Garcia",
    tableOfContents: [
      "What is Urban Forestry?",
      "Environmental Benefits",
      "Social and Health Benefits",
      "Economic Impact",
      "Successful Programs",
      "Getting Started",
    ],
    hero_image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&auto=format&fit=crop",
    isPublished: true,
  },
  {
    slug: "electric-vehicles-environmental-impact",
    title: "Electric Vehicles: Environmental Impact and Future",
    introduction: {
      title: "The Electric Revolution",
      description:
        "Electric vehicles are reshaping the automotive industry and our approach to transportation. This article examines their environmental impact, benefits, challenges, and what the future holds for EV technology.",
    },
    descriptionSection: {
      title: "Understanding EV Environmental Benefits",
      description:
        "While electric vehicles produce zero tailpipe emissions, their overall environmental impact depends on how the electricity is generated. We explore the lifecycle emissions of EVs, compare them to traditional vehicles, and discuss the infrastructure needed to support widespread EV adoption.",
    },
    publicationDate: new Date("2024-06-05"),
    category: "Transportation",
    readingTime: 11,
    authorName: "Robert Kim",
    tableOfContents: [
      "How EVs Work",
      "Environmental Benefits",
      "Lifecycle Analysis",
      "Charging Infrastructure",
      "Battery Technology",
      "Future of Transportation",
    ],
    hero_image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?w=1200&auto=format&fit=crop",
    isPublished: true,
  },
  {
    slug: "sustainable-agriculture-practices",
    title: "Sustainable Agriculture Practices for Modern Farmers",
    introduction: {
      title: "Farming for the Future",
      description:
        "Sustainable agriculture is essential for feeding a growing population while protecting our environment. Learn about innovative farming practices that increase productivity while maintaining soil health and biodiversity.",
    },
    descriptionSection: {
      title: "Modern Sustainable Farming Techniques",
      description:
        "From crop rotation and cover crops to integrated pest management and precision agriculture, sustainable farming practices are helping farmers produce more food with less environmental impact. This guide covers the latest techniques and technologies in sustainable agriculture.",
    },
    publicationDate: new Date("2024-06-22"),
    category: "Agriculture",
    readingTime: 9,
    authorName: "Jennifer Lee",
    tableOfContents: [
      "Principles of Sustainable Agriculture",
      "Soil Health Management",
      "Water Conservation",
      "Integrated Pest Management",
      "Organic Farming",
      "Technology in Agriculture",
    ],
    hero_image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&auto=format&fit=crop",
    isPublished: true,
  },
  {
    slug: "renewable-energy-storage-solutions",
    title: "Renewable Energy Storage Solutions",
    introduction: {
      title: "Storing Clean Energy",
      description:
        "Energy storage is the key to making renewable energy reliable and accessible 24/7. This article explores the latest battery technologies, pumped hydro storage, and other innovative solutions for storing renewable energy.",
    },
    descriptionSection: {
      title: "The Future of Energy Storage",
      description:
        "As renewable energy sources become more prevalent, effective energy storage solutions are crucial. From lithium-ion batteries to flow batteries, compressed air energy storage, and hydrogen storage, we examine the technologies that are making renewable energy more reliable and cost-effective.",
    },
    publicationDate: new Date("2024-07-10"),
    category: "Renewable Energy",
    readingTime: 10,
    authorName: "Ahmed Hassan",
    tableOfContents: [
      "Why Energy Storage Matters",
      "Battery Technologies",
      "Pumped Hydro Storage",
      "Compressed Air Energy Storage",
      "Hydrogen Storage",
      "Grid Integration",
    ],
    hero_image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&auto=format&fit=crop",
    isPublished: true,
  },
];

// Seed Blogs
const seedBlogs = async (): Promise<void> => {
  try {
    // Clear existing blogs
    await BlogModel.deleteMany({});
    console.log("Cleared existing blogs");

    // Insert blogs
    await BlogModel.insertMany(blogSeedData);
    console.log(`✅ Created ${blogSeedData.length} blogs`);
  } catch (error) {
    console.error("❌ Error seeding blogs:", error);
    throw error;
  }
};

// Seed data for Contact Info
const contactInfoSeedData = {
  email: "info@ecoweb.com",
  phone: "+1 (555) 123-4567",
  location: "123 Green Street, Eco City, EC 12345, United States",
  instagram_url: "https://instagram.com/ecoweb",
  facebook_url: "https://facebook.com/ecoweb",
  whatsapp: "+15551234567",
  youtube_url: "https://youtube.com/@ecoweb",
};

// Seed data for Contact Form Submissions
const contactFormSubmissionSeedData = [
  {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phoneNumber: "+1 (555) 234-5678",
    message:
      "I'm interested in learning more about your sustainable design services. Could you provide more information about your eco-friendly building solutions?",
  },
  {
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@example.com",
    phoneNumber: "+1 (555) 345-6789",
    message:
      "We are planning a green building project and would like to discuss potential collaboration opportunities with your team.",
  },
  {
    firstName: "Michael",
    lastName: "Johnson",
    email: "michael.johnson@example.com",
    phoneNumber: "+1 (555) 456-7890",
    message:
      "I attended one of your webinars and was impressed. I'd like to schedule a consultation for my upcoming project.",
  },
  {
    firstName: "Sarah",
    lastName: "Williams",
    email: "sarah.williams@example.com",
    phoneNumber: "+1 (555) 567-8901",
    message:
      "Could you provide a quote for sustainable interior design services for our new office space?",
  },
  {
    firstName: "David",
    lastName: "Brown",
    email: "david.brown@example.com",
    phoneNumber: "+1 (555) 678-9012",
    message:
      "I'm interested in your waste management solutions. Please send me more details about your recycling programs.",
  },
];

// Seed Contact Info
const seedContactInfo = async (): Promise<void> => {
  try {
    // Clear existing contact info and submissions
    await ContactInfo.deleteMany({});
    await ContactFormSubmission.deleteMany({});
    console.log("Cleared existing contact info and submissions");

    // Insert contact info (singleton)
    await ContactInfo.create(contactInfoSeedData);
    console.log("✅ Created contact info");

    // Insert contact form submissions
    await ContactFormSubmission.insertMany(contactFormSubmissionSeedData);
    console.log(
      `✅ Created ${contactFormSubmissionSeedData.length} contact form submissions`
    );
  } catch (error) {
    console.error("❌ Error seeding contact info:", error);
    throw error;
  }
};

// Main seed function
const seedDatabase = async (): Promise<void> => {
  try {
    // Connect to MongoDB
    await mongoose.connect(config.mongodbUri, {
      serverSelectionTimeoutMS: 30000, // Increased to 30 seconds for Atlas
      socketTimeoutMS: 45000,
      connectTimeoutMS: 30000, // Connection timeout
      family: 4, // Use IPv4
      retryWrites: true,
      w: "majority",
    });
    console.log("Connected to MongoDB");

    // Seed data
    await seedProjects();
    await seedSpecializations();
    await seedAboutUs();
    await seedClients();
    await seedPartners();
    await seedStatistics();
    await seedTeamMembers();
    await seedInteriorDesignService();
    await seedPortfolio();
    await seedContactInfo();
    await seedBlogs();

    console.log("✅ Database seeding completed successfully");
  } catch (error) {
    console.error("❌ Database seeding failed:", error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed");
    process.exit(0);
  }
};

// Run seed if this file is executed directly
if (require.main === module) {
  seedDatabase();
}

export {
  seedDatabase,
  seedProjects,
  seedSpecializations,
  seedAboutUs,
  seedClients,
  seedPartners,
  seedStatistics,
  seedTeamMembers,
  seedInteriorDesignService,
  seedPortfolio,
  seedContactInfo,
  seedBlogs,
};
