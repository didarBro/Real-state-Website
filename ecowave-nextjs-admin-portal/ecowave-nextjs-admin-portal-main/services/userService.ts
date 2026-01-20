import { AxiosRequestConfig } from "axios";
import apiClient from "./apiClient";



// ✅ GET
export const getData = async <T>(
  url: string,
  config?: AxiosRequestConfig
): Promise<T> => {
  try {
    console.log("📤 Sending GET request to:", url);
    const response = await apiClient.get<T>(url, config);
    console.log("✅ GET Success:", url, response.data);
    return response.data;
  } catch (error: any) {
    console.error("GET Error:", url);
    console.error("Error details:", {
      code: error.code,
      message: error.message,
      response: error.response,
      config: error.config
    });

    // If we got a response, check if it's actually successful
    if (error.response) {
      console.log("📦 Response received despite error:", error.response);
      
      // If status is 2xx, treat as success even if there was an error
      if (error.response.status >= 200 && error.response.status < 300) {
        console.log("✅ Treating as success due to 2xx status code");
        return error.response.data;
      }
      
      // Otherwise, it's a real API error (4xx, 5xx)
      console.error(`API Error [${error.response.status}]: ${url}`, error.response.data);
      throw error;
    }
    
    // Handle network errors (CORS, connection refused, etc.)
    if (error.code === "ERR_NETWORK" || error.message === "Network Error") {
      console.warn(`⚠️ CORS or Network Error: Cannot reach server at ${url}`);
      console.warn("💡 This is likely a CORS issue. Check your backend CORS configuration.");
      return null as T;
    }
    
    // Handle request errors (timeout, etc.)
    console.error(`Request Error: ${url}`, error.message);
    return null as T;
  }
};

// ✅ POST with smart Content-Type detection
export const postData = async <T>(
  url: string,
  data: any,
  config?: AxiosRequestConfig
): Promise<T> => {
  try {
    const isForm = data instanceof FormData;

    const response = await apiClient.post(url, data, {
      ...config,
      headers: {
        ...(isForm ? {} : { "Content-Type": "application/json" }),
        ...config?.headers,
      },
    });

    console.log("✅ POST Success:", url, response.data);
    return response.data;
  } catch (error: any) {
    // If we got a response, check if it's actually successful
    if (error.response) {
      console.log("📦 Response received despite error:", error.response);
      
      // If status is 2xx, treat as success even if there was an error
      if (error.response.status >= 200 && error.response.status < 300) {
        console.log("✅ Treating as success due to 2xx status code");
        return error.response.data;
      }
      
      // Otherwise, it's a real API error (4xx, 5xx)
      console.error(`API Error [${error.response.status}]: ${url}`, error.response.data);
      throw error;
    }
    
    // Handle network errors gracefully
    if (error.code === "ERR_NETWORK" || error.message === "Network Error") {
      console.warn(
        `⚠️ Network Error: Server is not available. POST request to ${url} failed.`
      );
      throw new Error(error.message);
    }
    
    // Re-throw other errors so components can handle them
    console.error("Unknown error:", error);
    throw error;
  }
};

// ✅ PATCH with smart Content-Type detection
export const updateData = async <T>(
  url: string,
  data: any,
  config?: AxiosRequestConfig
): Promise<T> => {
  try {
    const isForm = data instanceof FormData;

    const response = await apiClient.patch<T>(url, data, {
      ...config,
      headers: {
        ...(isForm ? {} : { "Content-Type": "application/json" }),
        ...config?.headers,
      },
    });

    return response.data;
  } catch (error: any) {
    // Handle network errors gracefully
    if (error.code === "ERR_NETWORK" || error.message === "Network Error") {
      console.warn(
        `⚠️ Network Error: Server is not available. PATCH request to ${url} failed.`
      );
      throw new Error("Server is not available. Please check your connection.");
    }
    // Re-throw other errors so components can handle them
    throw error;
  }
};

// ✅ DELETE
export const deleteData = async <T>(
  url: string,
  config?: AxiosRequestConfig
): Promise<T> => {
  try {
    const response = await apiClient.delete<T>(url, config);
    return response.data;
  } catch (error: any) {
    // Handle network errors gracefully
    if (error.code === "ERR_NETWORK" || error.message === "Network Error") {
      console.warn(
        `⚠️ Network Error: Server is not available. DELETE request to ${url} failed.`
      );
      throw new Error("Server is not available. Please check your connection.");
    }
    // Re-throw other errors so components can handle them
    throw error;
  }
};
