import mongoose from 'mongoose';
import { Project, ProjectItem } from './project.model';
import {
  IProject,
  ICreateProjectRequest,
  IUpdateProjectRequest,
  ICreateProjectItemRequest,
  IUpdateProjectItemRequest,
  IDeleteResponse,
} from './project.interface';
import ApiError from '../../errors/ApiError';
import httpStatus from 'http-status';
import fs from 'fs';
import path from 'path';

const createProject = async (projectData: ICreateProjectRequest): Promise<IProject> => {
  // Create project first
  const project = new Project({
    heading: projectData.heading,
    description: projectData.description,
    projects: [],
  });

  const savedProject = await project.save();

  // Create project items with correct projectId
  const projectItems = await Promise.all(
    projectData.projects.map(async (item) => {
      const projectItem = new ProjectItem({
        imageUrl: item.imageUrl,
        title: item.title,
        description: item.description,
        order: item.order,
        projectId: savedProject._id,
      });
      return await projectItem.save();
    })
  );

  // Update project with item references
  savedProject.projects = projectItems.map((item) => item._id);
  await savedProject.save();

  // Populate and return
  const populatedProject = await Project.findById(savedProject._id).populate('projects');
  if (!populatedProject) {
    throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Failed to create project');
  }

  return formatProjectResponse(populatedProject);
};

const getProject = async (): Promise<IProject | null> => {
  const project = await Project.findOne().populate('projects').sort({ createdAt: -1 });
  if (!project) {
    return null;
  }
  return formatProjectResponse(project);
};

const updateProject = async (projectId: string, updateData: IUpdateProjectRequest): Promise<IProject> => {
  const project = await Project.findById(projectId);
  if (!project) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
  }

  if (updateData.heading !== undefined) {
    project.heading = updateData.heading;
  }
  if (updateData.description !== undefined) {
    project.description = updateData.description;
  }

  if (updateData.projects !== undefined) {
    // Get existing project items to delete their image files
    const existingItems = await ProjectItem.find({ projectId: project._id.toString() } as any);
    for (const item of existingItems) {
      if (item.imageUrl) {
        await deleteImageFile(item.imageUrl);
      }
    }

    // Delete existing project items
    await ProjectItem.deleteMany({ projectId: project._id.toString() } as any);

    // Create new project items
    const newProjectItems = await Promise.all(
      updateData.projects.map(async (item) => {
        const projectItem = new ProjectItem({
          imageUrl: item.imageUrl,
          title: item.title,
          description: item.description,
          order: item.order,
          projectId: project._id,
        });
        return await projectItem.save();
      })
    );

    project.projects = newProjectItems.map((item) => item._id);
  }

  const updatedProject = await project.save();
  const populatedProject = await Project.findById(updatedProject._id).populate('projects');
  if (!populatedProject) {
    throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Failed to update project');
  }

  return formatProjectResponse(populatedProject);
};

const deleteProject = async (projectId: string): Promise<IDeleteResponse> => {
  const project = await Project.findById(projectId);
  if (!project) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
  }

  // Get all project items to delete their image files
  const projectItems = await ProjectItem.find({ projectId: project._id.toString() } as any);
  for (const item of projectItems) {
    if (item.imageUrl) {
      await deleteImageFile(item.imageUrl);
    }
  }

  // Delete all associated project items
  await ProjectItem.deleteMany({ projectId: project._id.toString() } as any);

  // Delete the project
  await Project.findByIdAndDelete(projectId);

  return {
    message: 'Project deleted successfully',
    deletedId: projectId,
  };
};

const getProjectItem = async (itemId: string) => {
  const projectItem = await ProjectItem.findById(itemId);
  if (!projectItem) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project item not found');
  }
  return formatProjectItemResponse(projectItem);
};

const createProjectItem = async (itemData: ICreateProjectItemRequest) => {
  // Verify project exists
  const project = await Project.findById(itemData.projectId);
  if (!project) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
  }

  const projectItem = new ProjectItem({
    imageUrl: itemData.imageUrl,
    title: itemData.title,
    description: itemData.description,
    order: itemData.order,
    projectId: itemData.projectId,
  });

  const savedItem = await projectItem.save();

  // Add to project's projects array
  project.projects.push(savedItem._id);
  await project.save();

  return formatProjectItemResponse(savedItem, true);
};

const updateProjectItem = async (itemId: string, updateData: IUpdateProjectItemRequest) => {
  const projectItem = await ProjectItem.findById(itemId);
  if (!projectItem) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project item not found');
  }

  if (updateData.imageUrl !== undefined) {
    // Delete old image file if it exists
    if (projectItem.imageUrl) {
      await deleteImageFile(projectItem.imageUrl);
    }
    projectItem.imageUrl = updateData.imageUrl;
  }
  if (updateData.title !== undefined) {
    projectItem.title = updateData.title;
  }
  if (updateData.description !== undefined) {
    projectItem.description = updateData.description;
  }
  if (updateData.order !== undefined) {
    projectItem.order = updateData.order;
  }

  const updatedItem = await projectItem.save();
  return formatProjectItemResponse(updatedItem, false);
};

const deleteProjectItem = async (itemId: string): Promise<IDeleteResponse> => {
  const projectItem = await ProjectItem.findById(itemId);
  if (!projectItem) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project item not found');
  }

  // Delete the image file if it exists
  if (projectItem.imageUrl) {
    await deleteImageFile(projectItem.imageUrl);
  }

  // Remove from project's projects array
  if (projectItem.projectId) {
    const project = await Project.findById(projectItem.projectId);
    if (project) {
      project.projects = project.projects.filter(
        (id) => id.toString() !== projectItem._id.toString()
      );
      await project.save();
    }
  }

  await ProjectItem.findByIdAndDelete(itemId);

  return {
    message: 'Project item deleted successfully',
    deletedId: itemId,
  };
};

// Helper functions to format responses
const formatProjectResponse = (project: any): IProject => {
  const projects = Array.isArray(project.projects)
    ? project.projects.map((item: any) => ({
        id: item._id ? item._id.toString() : item.id,
        imageUrl: item.imageUrl,
        title: item.title,
        description: item.description,
        order: item.order,
      }))
    : [];

  return {
    id: project._id ? project._id.toString() : project.id,
    heading: project.heading,
    description: project.description,
    projects,
    createdAt: project.createdAt ? project.createdAt.toISOString() : undefined,
    updatedAt: project.updatedAt ? project.updatedAt.toISOString() : undefined,
  };
};

const formatProjectItemResponse = (item: any, includeCreatedAt: boolean = false) => {
  const response: any = {
    id: item._id ? item._id.toString() : item.id,
    imageUrl: item.imageUrl,
    title: item.title,
    description: item.description,
    order: item.order,
    projectId: item.projectId ? item.projectId.toString() : item.projectId,
  };

  if (includeCreatedAt && item.createdAt) {
    response.createdAt = item.createdAt.toISOString();
  } else if (!includeCreatedAt && item.updatedAt) {
    response.updatedAt = item.updatedAt.toISOString();
  }

  return response;
};

const deleteImageFile = async (imagePath: string): Promise<void> => {
  try {
    const filePath = path.join(process.cwd(), imagePath);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (error) {
    // Log error but don't throw - file deletion failure shouldn't break the operation
    console.error('Error deleting image file:', error);
  }
};

export const projectService = {
  createProject,
  getProject,
  updateProject,
  deleteProject,
  getProjectItem,
  createProjectItem,
  updateProjectItem,
  deleteProjectItem,
  deleteImageFile,
};

