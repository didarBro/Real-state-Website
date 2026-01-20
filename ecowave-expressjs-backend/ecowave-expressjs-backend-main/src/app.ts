import express, { Application } from "express";
import cors from "cors";
import globalErrorHandler from "./errors/globalErrorHandler";
import aboutUsRoutes from "./modules/about-us/about-us.route";
import portfolioRoutes from "./modules/portfolio/portfolio.route";
import partnerRoutes from "./modules/partner/partner.route";
import projectRoutes from "./modules/project/project.route";
import specializationRoutes from "./modules/specialization/specialization.route";
import clientRoutes from "./modules/client/client.route";
import teamMemberRoutes from "./modules/team-member/team-member.route";
import { contracctInfoRoutes } from "./modules/contracct-info/contracct-info.route";
import { authRoutes } from "./modules/auth/auth.route";
import { blogRoutes } from "./modules/blog/blog.route";
import statisticRoutes from "./modules/statistic/statistic.route";
import ownerHonoredRoutes from "./modules/company-owner/company-owner.route";
import { mediaPublicationRoutes } from "./modules/media-publication/media-publication.route";

import path from "path";
import { interiorDesignServiceRoutes } from "./modules/interior-design-service/interior-design-service.route";

const app: Application = express();

// CORS Configuration
app.use(
  cors({
    origin: ["https://ecowavedesign.com", "https://control-panel.ecowavedesign.com"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use("/api/uploads", express.static(path.join(process.cwd(), "uploads")));

// Routes
app.use("/api/about-us", aboutUsRoutes);
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/partner", partnerRoutes);
app.use("/api/project", projectRoutes);
app.use("/api/specialization", specializationRoutes);
app.use("/api/client", clientRoutes);
app.use("/api/team-member", teamMemberRoutes);
app.use("/api/statistic", statisticRoutes);
app.use("/api/services", interiorDesignServiceRoutes);
app.use("/api/contact-info", contracctInfoRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/company-owner", ownerHonoredRoutes);
app.use("/api/media-publications", mediaPublicationRoutes);
// Global error handler
app.use(globalErrorHandler);

export default app;
