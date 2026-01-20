import apiClient from "./apiClient";

// Type Definitions
export interface Partner {
  id?: string;
  _id?: string;
  title: string;
  image: string;
}

export interface PartnersResponse {
  success: boolean;
  data?: Partner[] | unknown;
  partners?: Partner[];
  message?: string;
}

export interface PartnerResponse {
  success: boolean;
  message?: string;
  data?: unknown;
  partner?: unknown;
}

// API Functions

/**
 * Fetch all partners
 */
export const getPartners = async (): Promise<PartnersResponse> => {
  try {
    const response = await apiClient.get<PartnersResponse>("/partner");
    return response.data;
  } catch (error: unknown) {
    console.error("Error fetching partners:", error);
    throw error;
  }
};

/**
 * Create a new partner
 * @param data - Partner data including image file
 */
export const createPartner = async (data: FormData): Promise<PartnerResponse> => {
  try {
    const response = await apiClient.post<PartnerResponse>("/partner", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: unknown) {
    console.error("Error creating partner:", error);
    throw error;
  }
};

/**
 * Update an existing partner
 * @param id - Partner ID
 * @param data - Partner data including image file
 */
export const updatePartner = async (id: string, data: FormData): Promise<PartnerResponse> => {
  try {
    const response = await apiClient.patch<PartnerResponse>(`/partner/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: unknown) {
    console.error("Error updating partner:", error);
    throw error;
  }
};

/**
 * Get a single partner by ID
 * @param id - Partner ID
 */
export const getPartnerById = async (id: string): Promise<PartnerResponse> => {
  try {
    const response = await apiClient.get<PartnerResponse>(`/partner/${id}`);
    return response.data;
  } catch (error: unknown) {
    console.error("Error fetching partner:", error);
    throw error;
  }
};

/**
 * Delete a partner
 * @param id - Partner ID
 */
export const deletePartner = async (id: string): Promise<PartnerResponse> => {
  try {
    const response = await apiClient.delete<PartnerResponse>(`/partner/${id}`);
    return response.data;
  } catch (error: unknown) {
    console.error("Error deleting partner:", error);
    throw error;
  }
};

