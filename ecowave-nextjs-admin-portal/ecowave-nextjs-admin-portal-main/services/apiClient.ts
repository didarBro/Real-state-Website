import axios from "axios";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
export const API_SERVER_URL = API_BASE_URL.replace('/api', '');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false, // ✅ Set to false to avoid CORS credentials issues
  timeout: 60000, // 60 seconds timeout for large file uploads
  validateStatus: (status) => status >= 200 && status < 300,
});

// Add request interceptor to include auth token
apiClient.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem("ecowave_token");
    
    // Add token to headers if it exists
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle edge cases
apiClient.interceptors.response.use(
  (response) => {
    // Successfully received response
    return response;
  },
  (error) => {
    // If we have a response, pass it through even if there's an error
    if (error.response) {
      console.log("📦 Response interceptor caught error with response:", {
        status: error.response.status,
        data: error.response.data,
      });
    }
    // Pass the error to the caller
    return Promise.reject(error);
  }
);

export default apiClient;