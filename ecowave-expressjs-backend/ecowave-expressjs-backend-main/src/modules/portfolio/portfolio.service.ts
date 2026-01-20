import mongoose from 'mongoose';
import slugify from 'slugify';
import { PortfolioProject } from './portfolio.model';
import { PortfolioType } from './portfolio-type.model';
import {
  IProject,
  ICreateProjectRequest,
  IUpdateProjectRequest,
  IDeleteResponse,
  IProjectListResponse,
  IProjectType,
  IProjectListItem,
  IProjectBasicInfo,
  IProjectBeforeImages,
  IProjectOverview,
  IProjectTypesResponse,
} from './portfolio.interface';
import ApiError from '../../errors/ApiError';
import httpStatus from 'http-status';

const createProject = async (projectData: ICreateProjectRequest): Promise<IProject> => {
  // Slugify the type name
  const typeSlug = slugify(projectData.type, {
    lower: true,
    strict: true,
    trim: true,
  });

  // Slugify the title
  const titleSlug = slugify(projectData.title, {
    lower: true,
    strict: true,
    trim: true,
  });

  // Check if type exists in the database
  let typeDoc = await PortfolioType.findOne({ slug: typeSlug });

  // If type doesn't exist, create it
  if (!typeDoc) {
    typeDoc = new PortfolioType({
      name: projectData.type.trim(),
      slug: typeSlug,
    });
    await typeDoc.save();
  }

  // Use the slug for the project
  const projectDataWithSlug = {
    ...projectData,
    type: typeSlug,
    slug: titleSlug,
  };

  const project = new PortfolioProject(projectDataWithSlug);
  const savedProject = await project.save();
  return formatProjectResponse(savedProject);
};

const getAllProjects = async (
  type?: string,
  page: number = 1,
  limit: number = 12
): Promise<IProjectListResponse> => {
  const skip = (page - 1) * limit;
  
  // Build query
  const query: any = {};
  let typeSlug: string | undefined;
  
  // Handle type filtering - slugify the type name if provided
  if (type && type.trim() && type !== 'All' && type.toLowerCase() !== 'all') {
    // Slugify the type name (handles spaces and special characters)
    typeSlug = slugify(type.trim(), {
      lower: true,
      strict: true,
      trim: true,
    });
    query.type = typeSlug;
  }

  // Get total count of projects matching the query (before pagination)
  const total = await PortfolioProject.countDocuments(query);

  // Get projects with pagination
  const projects = await PortfolioProject.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .lean();

  // Get all available types with counts from PortfolioType collection
  const typeDocs = await PortfolioType.find().lean();
  const typeCounts = await PortfolioProject.aggregate([
    {
      $group: {
        _id: '$type',
        count: { $sum: 1 },
      },
    },
  ]);

  const totalProjects = await PortfolioProject.countDocuments();
  
  // Map type slugs to names and counts
  const typeCountMap = new Map(typeCounts.map((tc) => [tc._id, tc.count]));
  
  const availableTypes: IProjectType[] = [
    { name: 'All', count: totalProjects },
    ...typeDocs.map((typeDoc) => ({
      name: typeDoc.name,
      count: typeCountMap.get(typeDoc.slug) || 0,
    })),
  ];

  const projectListItems: IProjectListItem[] = projects.map((project) => ({
    id: project._id.toString(),
    title: project.title,
    location: project.location,
    duration: project.duration || project.year, // Use duration if available, otherwise year
    description: project.description,
    type: project.type,
    projectType: project.projectType,
    image: project.hero_image,
  }));

  // Get the type name if filtering by type
  let selectedTypeName = type || 'All';
  if (typeSlug) {
    const typeDoc = await PortfolioType.findOne({ slug: typeSlug }).lean();
    if (typeDoc) {
      selectedTypeName = typeDoc.name;
    }
  }

  return {
    projects: projectListItems,
    total, // Total count of projects matching the filter (prominent at top level)
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
    filters: {
      availableTypes,
      selectedType: selectedTypeName,
      selectedTypeSlug: typeSlug || undefined,
    },
  };
};

const getProjectsByType = async (
  type: string | undefined,
  page: number = 1,
  limit: number = 12
): Promise<IProjectListResponse> => {
  const skip = (page - 1) * limit;

  // Build query - if no type provided, get all projects
  const query: any = {};
  let typeSlug: string | undefined;
  let selectedTypeName = 'All';

  // If type is provided and not "all", filter by type
  if (type && type.trim() && type.toLowerCase() !== 'all') {
    // Slugify the type for querying
    typeSlug = slugify(type.trim(), {
      lower: true,
      strict: true,
      trim: true,
    });
    query.type = typeSlug;
  }

  // Get total count of projects matching the query (before pagination)
  const total = await PortfolioProject.countDocuments(query);

  // Get projects with pagination
  const projects = await PortfolioProject.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .lean();

  // Get all available types with counts from PortfolioType collection
  const typeDocs = await PortfolioType.find().lean();
  const typeCounts = await PortfolioProject.aggregate([
    {
      $group: {
        _id: '$type',
        count: { $sum: 1 },
      },
    },
  ]);

  const totalProjects = await PortfolioProject.countDocuments();
  
  // Map type slugs to names and counts
  const typeCountMap = new Map(typeCounts.map((tc) => [tc._id, tc.count]));
  
  const availableTypes: IProjectType[] = [
    { name: 'All', count: totalProjects },
    ...typeDocs.map((typeDoc) => ({
      name: typeDoc.name,
      count: typeCountMap.get(typeDoc.slug) || 0,
    })),
  ];

  const projectListItems: IProjectListItem[] = projects.map((project) => ({
    id: project._id.toString(),
    title: project.title,
    location: project.location,
    duration: project.duration || project.year, // Use duration if available, otherwise year
    description: project.description,
    type: project.type,
    projectType: project.projectType,
    image: project.hero_image,
  }));

  // Get the type name from the database if filtering by type
  if (typeSlug) {
    const typeDoc = await PortfolioType.findOne({ slug: typeSlug }).lean();
    if (typeDoc) {
      selectedTypeName = typeDoc.name;
    } else {
      // If type not found in database, use the original type name
      selectedTypeName = type || 'All';
    }
  }

  return {
    projects: projectListItems,
    total, // Total count of projects matching the filter (prominent at top level)
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
    filters: {
      availableTypes,
      selectedType: selectedTypeName,
      selectedTypeSlug: typeSlug,
    },
  };
};


const getProjectByName = async (name: string): Promise<IProject> => {
  // Decode URL-encoded name
  const decodedName = decodeURIComponent(name);
  
  // Slugify the input name for searching
  const nameSlug = slugify(decodedName, {
    lower: true,
    strict: true,
    trim: true,
  });
  
  // Find by slug
  const project = await PortfolioProject.findOne({ slug: nameSlug }).lean();

  if (!project) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
  }

  return formatProjectResponse(project);
};

const getProjectBasicInfo = async (name: string): Promise<IProjectBasicInfo> => {
  // Decode URL-encoded name
  const decodedName = decodeURIComponent(name);
  
  // Slugify the input name for searching
  const nameSlug = slugify(decodedName, {
    lower: true,
    strict: true,
    trim: true,
  });
  
  // Find by slug
  const project = await PortfolioProject.findOne({ slug: nameSlug }).lean();

  if (!project) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
  }

  return {
    id: project._id.toString(),
    title: project.title,
    type: project.type,
    projectType: project.projectType,
    description: project.description,
    location: project.location,
    hero_image: project.hero_image,
    year: project.year,
    area: project.area,
    client: project.client,
  };
};

const getProjectBeforeImages = async (name: string): Promise<IProjectBeforeImages> => {
  // Decode URL-encoded name
  const decodedName = decodeURIComponent(name);
  
  // Slugify the input name for searching
  const nameSlug = slugify(decodedName, {
    lower: true,
    strict: true,
    trim: true,
  });
  
  // Find by slug
  const project = await PortfolioProject.findOne({ slug: nameSlug }).lean();

  if (!project) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
  }

  return {
    images: (project.images || []).map((imgPair: any) => ({
      id: imgPair._id ? imgPair._id.toString() : imgPair.id,
      beforeImage: {
        id: imgPair.beforeImage?._id ? imgPair.beforeImage._id.toString() : imgPair.beforeImage?.id,
        url: imgPair.beforeImage?.url || '',
      },
      afterImage: {
        id: imgPair.afterImage?._id ? imgPair.afterImage._id.toString() : imgPair.afterImage?.id,
        url: imgPair.afterImage?.url || '',
      },
    })),
  };
};

const getProjectOverview = async (name: string): Promise<IProjectOverview> => {
  // Decode URL-encoded name
  const decodedName = decodeURIComponent(name);
  
  // Slugify the input name for searching
  const nameSlug = slugify(decodedName, {
    lower: true,
    strict: true,
    trim: true,
  });
  
  // Find by slug
  const project = await PortfolioProject.findOne({ slug: nameSlug }).lean();

  if (!project) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
  }

  return {
    projectOverview: project.projectOverview,
    keyFeatures: project.keyFeatures || [],
  };
};

const getProjectById = async (id: string): Promise<IProject> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid project ID');
  }

  const project = await PortfolioProject.findById(id).lean();
  if (!project) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
  }

  return formatProjectResponse(project);
};

const updateProject = async (
  id: string,
  updateData: IUpdateProjectRequest
): Promise<IProject> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid project ID');
  }

  const project = await PortfolioProject.findById(id);
  if (!project) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
  }

  // Update fields
  if (updateData.title !== undefined) {
    project.title = updateData.title;
    // Slugify the new title and update slug
    const titleSlug = slugify(updateData.title, {
      lower: true,
      strict: true,
      trim: true,
    });
    project.slug = titleSlug;
  }
  if (updateData.type !== undefined) {
    // Slugify the type name
    const typeSlug = slugify(updateData.type, {
      lower: true,
      strict: true,
      trim: true,
    });

    // Check if type exists in the database
    let typeDoc = await PortfolioType.findOne({ slug: typeSlug });

    // If type doesn't exist, create it
    if (!typeDoc) {
      typeDoc = new PortfolioType({
        name: updateData.type.trim(),
        slug: typeSlug,
      });
      await typeDoc.save();
    }

    project.type = typeSlug;
  }
  if (updateData.projectType !== undefined) project.projectType = updateData.projectType;
  if (updateData.description !== undefined) project.description = updateData.description;
  if (updateData.location !== undefined) project.location = updateData.location;
  if (updateData.hero_image !== undefined) project.hero_image = updateData.hero_image;
  if (updateData.year !== undefined) project.year = updateData.year;
  if (updateData.area !== undefined) project.area = updateData.area;
  if (updateData.client !== undefined) project.client = updateData.client;
  if (updateData.projectOverview !== undefined) project.projectOverview = updateData.projectOverview;
  if (updateData.keyFeatures !== undefined) project.keyFeatures = updateData.keyFeatures;
  if (updateData.duration !== undefined) project.duration = updateData.duration;
  if (updateData.feature !== undefined) project.feature = updateData.feature;
  if (updateData.images !== undefined) project.images = updateData.images as any;
  if (updateData.testimonial !== undefined) project.testimonial = updateData.testimonial as any;

  const updatedProject = await project.save();
  return formatProjectResponse(updatedProject);
};

const deleteProject = async (id: string): Promise<IDeleteResponse> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid project ID');
  }

  const project = await PortfolioProject.findByIdAndDelete(id);
  if (!project) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
  }

  return {
    message: 'Project deleted successfully',
  };
};

const getAllProjectTypes = async (): Promise<IProjectTypesResponse> => {
  const types = await PortfolioType.find({})
    .sort({ name: 1 })
    .lean();

  const typeItems = types.map((type) => ({
    id: type._id.toString(),
    name: type.name,
    slug: type.slug,
  }));

  return {
    types: typeItems,
    total: typeItems.length,
  };
};

const getAllProjectsData = async (): Promise<IProject[]> => {
  // Get all projects with all data, no pagination
  const projects = await PortfolioProject.find({})
    .sort({ createdAt: -1 })
    .lean();

  // Format all projects using the helper function
  return projects.map((project) => formatProjectResponse(project));
};

const getFeaturedProjects = async (): Promise<IProject[]> => {
  // Get all projects where feature is true, sorted by creation date (newest first)
  const projects = await PortfolioProject.find({ feature: true })
    .sort({ createdAt: -1 })
    .lean();

  // Format all featured projects using the helper function
  return projects.map((project) => formatProjectResponse(project));
};

// Helper function to format project response
const formatProjectResponse = (project: any): IProject => {
  return {
    id: project._id ? project._id.toString() : project.id,
    title: project.title,
    slug: project.slug,
    type: project.type,
    projectType: project.projectType,
    description: project.description,
    location: project.location,
    hero_image: project.hero_image,
    year: project.year,
    area: project.area,
    client: project.client,
    projectOverview: project.projectOverview,
    keyFeatures: (() => {
      const kf = project.keyFeatures || [];
      // Handle legacy format: if first item is a string, it's an array of strings
      if (kf.length > 0 && typeof kf[0] === 'string') {
        return [{ title: 'Features', bulletPoints: kf }];
      }
      // New format: array of objects with title and bulletPoints
      return kf.map((item: any) => ({
        title: item.title || '',
        bulletPoints: Array.isArray(item.bulletPoints) ? item.bulletPoints : [],
      }));
    })(),
    duration: project.duration,
    feature: project.feature !== undefined ? project.feature : false,
    images: (project.images || []).map((imgPair: any) => ({
      id: imgPair._id ? imgPair._id.toString() : imgPair.id,
      beforeImage: {
        id: imgPair.beforeImage?._id ? imgPair.beforeImage._id.toString() : imgPair.beforeImage?.id,
        url: imgPair.beforeImage?.url || '',
      },
      afterImage: {
        id: imgPair.afterImage?._id ? imgPair.afterImage._id.toString() : imgPair.afterImage?.id,
        url: imgPair.afterImage?.url || '',
      },
    })),
    testimonial: (() => {
      const testimonial = project.testimonial || {};
      // Handle new format with videos array
      if (testimonial.videos && Array.isArray(testimonial.videos)) {
        return {
          title: testimonial.title || '',
          description: testimonial.description || '',
          videos: testimonial.videos.map((video: any) => ({
            videoUrl: video.videoUrl || '',
            thumbnail_url: video.thumbnail_url || '',
          })),
        };
      }
      // Handle legacy format with videoUrl array (backward compatibility)
      if (testimonial.videoUrl) {
        const videoUrls = Array.isArray(testimonial.videoUrl) 
          ? testimonial.videoUrl 
          : [testimonial.videoUrl];
        return {
          title: testimonial.title || '',
          description: testimonial.description || '',
          videos: videoUrls.map((url: string) => ({
            videoUrl: url,
            thumbnail_url: '', // Default empty thumbnail for legacy data
          })),
        };
      }
      // Default empty testimonial
      return {
        title: testimonial.title || '',
        description: testimonial.description || '',
        videos: [],
      };
    })(),
    createdAt: project.createdAt ? project.createdAt.toISOString() : undefined,
    updatedAt: project.updatedAt ? project.updatedAt.toISOString() : undefined,
  };
};

export const portfolioService = {
  createProject,
  getAllProjects,
  getAllProjectsData,
  getFeaturedProjects,
  getProjectsByType,
  getAllProjectTypes,
  getProjectByName,
  getProjectById,
  getProjectBasicInfo,
  getProjectBeforeImages,
  getProjectOverview,
  updateProject,
  deleteProject,
};
