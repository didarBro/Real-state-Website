import mongoose from "mongoose";
import { InteriorDesignServiceModel } from "../modules/interior-design-service/interior-design-service.model";
import config from "../config/index";

// Ensure config is treated as an object, not a function
const configObj = config as { mongodbUri: string };

const seedInteriorDesignService = async () => {
  try {
    // 1️⃣ Connect to MongoDB (if not already connected)
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(configObj.mongodbUri, {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        family: 4,
      });
      console.log("🟢 MongoDB connected (seed)");
    }

    console.log("🌱 Starting InteriorDesignService seeding...");

    // 2️⃣ Clear existing data
    await InteriorDesignServiceModel.deleteMany({});
    console.log("🧹 Existing InteriorDesignService data cleared");

    // 3️⃣ Insert seed data
    await InteriorDesignServiceModel.create({
      slug: "interior-design-service",
      hero: {
        title: "Transform Your Space with Style",
        description:
          "We create stunning interiors that reflect your personality, lifestyle, and vision.",
        image: "https://example.com/images/hero.jpg",
      },

      philosophy: {
        sectionLabel: "Our Philosophy",
        title: "Design That Inspires Living",
        description:
          "We believe interior design should balance aesthetics, comfort, and functionality. Every space is crafted to elevate daily living while reflecting individual taste.",
      },

      stats: {
        interiorProjects: { count: 200, label: "Interior Projects", suffix: "+" },
        designAwards: { count: 15, label: "Design Awards", suffix: "+" },
        clientSatisfaction: { percentage: 98, label: "Client Satisfaction", suffix: "%" },
      },

      projects: [
        {
          id: "proj_001",
          title: "Luxury Penthouse",
          slug: "luxury-penthouse",
          description:
            "A high-end penthouse featuring premium materials and panoramic views.",
          image: "https://example.com/images/luxury-penthouse.jpg",
        },
        {
          id: "proj_002",
          title: "Modern Loft",
          slug: "modern-loft",
          description:
            "A minimalist loft with open layouts and contemporary finishes.",
          image: "https://example.com/images/modern-loft.jpg",
        },
        {
          id: "proj_003",
          title: "Coastal Villa",
          slug: "coastal-villa",
          description:
            "A serene coastal villa designed to maximize light and airflow.",
          image: "https://example.com/images/coastal-villa.jpg",
        },
      ],

      designPattern: {
        images: [
          "https://example.com/images/pattern1.jpg",
          "https://example.com/images/pattern2.jpg",
        ],
        clientCount: 150,
        patterns: [
          {
            title: "Minimalist Elegance",
            description: "Clean lines, neutral tones, and clutter-free environments.",
            duration: "1 week",
          },
          {
            title: "Luxury Comfort",
            description: "Rich textures, warm lighting, and premium finishes.",
            duration: "1 month",
          },
        ],
      },

      serviceSlugs: ["residential-design", "commercial-design", "renovation-services"],
      feature: false,
    } as any);

    console.log("✅ InteriorDesignService seeded successfully");

    // 4️⃣ Disconnect from MongoDB after seeding
    await mongoose.disconnect();
    console.log("🔴 MongoDB disconnected (seed)");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
};

// 5️⃣ AUTO-RUN WHEN FILE IS EXECUTED
(async () => {
  await seedInteriorDesignService();
})();
