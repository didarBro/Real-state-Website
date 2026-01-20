import { ProjectStat } from './statistic.model';
import {
  IProject,
  ICreateProjectRequest,
  IUpdateProjectRequest,
  IDeleteResponse,
} from './statistic.interface';
import ApiError from '../../errors/ApiError';
import httpStatus from 'http-status';
import fs from 'fs';
import path from 'path';

// Helper function to delete image file
const deleteImageFile = async (imagePath: string): Promise<void> => {
  try {
    const filePath = path.join(process.cwd(), imagePath);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (error) {
    console.error('Error deleting image file:', error);
  }
};

// Project Service Functions
const createProject = async (projectData: ICreateProjectRequest): Promise<IProject> => {
  const project = new ProjectStat({
    title: projectData.title,
    projectNumbers: projectData.projectNumbers,
    image: projectData.image,
  });

  const savedProject = await project.save();
  return formatProjectResponse(savedProject);
};

const getProjectById = async (projectId: string): Promise<IProject> => {
  const project = await ProjectStat.findById(projectId);
  if (!project) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
  }
  return formatProjectResponse(project);
};

const getAllProjects = async (): Promise<IProject[]> => {
  const projects = await ProjectStat.find().sort({ createdAt: -1 });
  return projects.map((project) => formatProjectResponse(project));
};

const updateProject = async (
  projectId: string,
  updateData: IUpdateProjectRequest
): Promise<IProject> => {
  const project = await ProjectStat.findById(projectId);
  if (!project) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
  }

  if (updateData.title !== undefined) {
    project.title = updateData.title;
  }
  if (updateData.projectNumbers !== undefined) {
    project.projectNumbers = updateData.projectNumbers;
  }
  if (updateData.image !== undefined) {
    if (project.image) {
      await deleteImageFile(project.image);
    }
    project.image = updateData.image;
  }

  const updatedProject = await project.save();
  return formatProjectResponse(updatedProject);
};

const deleteProject = async (projectId: string): Promise<IDeleteResponse> => {
  const project = await ProjectStat.findById(projectId);
  if (!project) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Project not found');
  }

  if (project.image) {
    await deleteImageFile(project.image);
  }

  await ProjectStat.findByIdAndDelete(projectId);

  return {
    message: 'Project deleted successfully',
    deletedId: projectId,
  };
};

const formatProjectResponse = (project: any): IProject => {
  return {
    id: project._id ? project._id.toString() : project.id,
    title: project.title,
    projectNumbers: project.projectNumbers,
    image: project.image,
    createdAt: project.createdAt ? project.createdAt.toISOString() : undefined,
    updatedAt: project.updatedAt ? project.updatedAt.toISOString() : undefined,
  };
};

export const statisticService = {
  // Project
  createProject,
  getProjectById,
  getAllProjects,
  updateProject,
  deleteProject,
  deleteImageFile,
};







