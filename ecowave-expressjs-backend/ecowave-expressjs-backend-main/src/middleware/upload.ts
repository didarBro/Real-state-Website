import multer from "multer";
import path from "path";
import fs from "fs";
import { Readable } from "stream";
import config from "../config";

// Helper function to create upload directory
const createUploadDir = (dirPath: string) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

// File filter - only accept images
const fileFilter = (
  req: any,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  const allowedMimes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/gif",
    "image/webp",
  ];
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed."
      )
    );
  }
};

// Configure multer for partners
const partnersStorage = multer.memoryStorage();

export const upload = multer({
  storage: partnersStorage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Configure multer for about-us images
const aboutUsStorage = multer.memoryStorage();

export const uploadAboutUs = multer({
  storage: aboutUsStorage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Configure multer for portfolio images
const portfolioStorage = multer.memoryStorage();

export const uploadPortfolio = multer({
  storage: portfolioStorage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Configure multer for project images
const projectStorage = multer.memoryStorage();

export const uploadProject = multer({
  storage: projectStorage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Configure multer for specialization images
const specializationStorage = multer.memoryStorage();

export const uploadSpecialization = multer({
  storage: specializationStorage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Configure multer for client images
const clientStorage = multer.memoryStorage();

export const uploadClient = multer({
  storage: clientStorage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Configure multer for team-member images
const teamMemberStorage = multer.memoryStorage();

export const uploadTeamMember = multer({
  storage: teamMemberStorage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Configure multer for interior-design-service images
const interiorDesignServiceStorage = multer.memoryStorage();

export const uploadInteriorDesignService = multer({
  storage: interiorDesignServiceStorage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Configure multer for statistic images
const statisticStorage = multer.memoryStorage();

export const uploadStatistic = multer({
  storage: statisticStorage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Configure multer for blog images
const blogStorage = multer.memoryStorage();

export const uploadBlog = multer({
  storage: blogStorage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Configure multer for media-publication images
const mediaPublicationStorage = multer.memoryStorage();

export const uploadMediaPublication = multer({
  storage: mediaPublicationStorage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Function to upload image to Cloudinary
export const uploadToCloudinary = (
  buffer: Buffer,
  folder: string = "ecoweb/dynamicImages",
  publicId?: string
): Promise<{ secure_url: string; [key: string]: any }> => {
  return new Promise((resolve, reject) => {
    // Check if buffer exists and is valid
    if (!buffer || !Buffer.isBuffer(buffer)) {
      return reject(new Error("Invalid or empty buffer provided"));
    }

    // Create a readable stream from the buffer
    const bufferStream = Readable.from(buffer);

    const uploadStream = config.cloudinary.uploader.upload_stream(
      {
        folder,
        public_id: publicId,
        resource_type: "image",
      },
      (error, result: any) => {
        if (error) {
          reject(error);
        } else if (result) {
          resolve(result);
        } else {
          reject(new Error("Upload failed - no result returned"));
        }
      }
    );

    // Pipe the buffer stream to the upload stream
    bufferStream.pipe(uploadStream);
  });
};

// Helper function to extract partial Cloudinary path (everything after /upload/)
// This returns only: v1234567/folder/filename.jpg instead of full URL
export const extractCloudinaryPath = (fullUrl: string): string => {
  const uploadIndex = fullUrl.indexOf("/upload/");
  if (uploadIndex !== -1) {
    return fullUrl.substring(uploadIndex + 8); // +8 to skip '/upload/'
  }
  return fullUrl; // fallback to full URL if pattern not found
};
