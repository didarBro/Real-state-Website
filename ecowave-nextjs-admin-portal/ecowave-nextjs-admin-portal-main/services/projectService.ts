import apiClient from "./apiClient";

// Type Definitions
export interface ProjectType {
  id: string;
  name: string;
  slug: string;
}

export interface ProjectTypesResponse {
  success: boolean;
  data: {
    types: ProjectType[];
    total: number;
  };
}

export interface CreateProjectPayload {
  title: string;
  type: string; // Send name of the type
  projectType: string;
  description: string;
  location: string;
  hero_image: File;
  year: string;
  area: string;
  client: string;
  projectOverview: string;
  keyFeatures: string;
  duration: string;
  imagePair_0_beforeImage: File;
  imagePair_0_afterImage: File;
  imagePair_1_beforeImage: File;
  imagePair_1_afterImage: File;
  imagePair_1_afterImage_1: File;
  testimonial: string;
}

export interface Project {
  id?: string;
  _id?: string;
  title: string;
  location: string;
  duration: string;
  description: string;
  type: string;
  projectType: string;
  image: string;
}

export interface ProjectsResponse {
  success: boolean;
  data: {
    projects: Project[];
    total: number;
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
    filters: {
      availableTypes: Array<{
        name: string;
        count: number;
      }>;
      selectedType: string;
    };
  };
}

export interface ProjectResponse {
  success: boolean;
  message?: string;
  data?: unknown;
}

// API Functions

/**
 * Fetch all project types
 */
export const getProjectTypes = async (): Promise<ProjectTypesResponse> => {
  try {
    const response = await apiClient.get<ProjectTypesResponse>("/portfolio/types");
    return response.data;
  } catch (error: unknown) {
    console.error("Error fetching project types:", error);
    throw error;
  }
};

/**
 * Fetch all projects with optional filtering and pagination
 * @param type - Optional type filter (default: 'All')
 * @param page - Page number (default: 1)
 * @param limit - Items per page (default: 12)
 */
export const getProjects = async (
  type: string = 'All',
  page: number = 1,
  limit: number = 12
): Promise<ProjectsResponse> => {
  try {
    const response = await apiClient.get<ProjectsResponse>("/portfolio/all/projects", {
      params: { type, page, limit }
    });
    return response.data;
  } catch (error: unknown) {
    console.error("Error fetching projects:", error);
    throw error;
  }
};

/**
 * Create a new project
 * @param data - Project data including files
 */
export const createProject = async (data: FormData): Promise<ProjectResponse> => {
  try {
    const response = await apiClient.post<ProjectResponse>("/portfolio/project", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: unknown) {
    console.error("Error creating project:", error);
    throw error;
  }
};

/**
 * Update an existing project
 * @param id - Project ID
 * @param data - Project data including files
 */
export const updateProject = async (id: string, data: FormData): Promise<ProjectResponse> => {
  try {


    console.log("Updating project:", id); 
    const response = await apiClient.patch<ProjectResponse>(`/portfolio/project/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: unknown) {
    console.error("Error updating project:", error);
    throw error;
  }
};

/**
 * Get a single project by ID
 * @param id - Project ID
 */
export const getProjectById = async (id: string): Promise<ProjectResponse> => {
  try {
    const response = await apiClient.get<ProjectResponse>(`/portfolio/project/id/${id}`);
    return response.data;
  } catch (error: unknown) {
    console.error("Error fetching project:", error);
    throw error;
  }
};

/**
 * Delete a project
 * @param id - Project ID
 */
export const deleteProject = async (id: string): Promise<ProjectResponse> => {
  try {
    const response = await apiClient.delete<ProjectResponse>(`/portfolio/project/${id}`);
    return response.data;
  } catch (error: unknown) {
    console.error("Error deleting project:", error);
    throw error;
  }
};

