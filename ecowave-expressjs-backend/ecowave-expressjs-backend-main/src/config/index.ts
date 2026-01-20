import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";

dotenv.config();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  mongodbUri: process.env.MONGODB_URI || "mongodb://admin:bokKo8coKkoR@mongodb_prod:27017/ecoweb?authSource=admin",
  adminApiKey: process.env.ADMIN_API_KEY || "",
  defaultUser: {
    email: process.env.DEFAULT_USER_EMAIL || "admin@ecowave.com",
    password: process.env.DEFAULT_USER_PASSWORD || "admin123456",
    name: process.env.DEFAULT_USER_NAME || "Admin",
  },
  jwt: {
    secret:
      process.env.JWT_SECRET || "your-secret-jwt-key-change-in-production",
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  },
  cloudinary,
};

export default config;
