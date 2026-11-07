import axios from "axios";

// Configured Axios client for FurnCo e-commerce API requests
export const axiosClient = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 8000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request Interceptor: Logs or attaches auth tokens if needed
axiosClient.interceptors.request.use(
  (config) => {
    // Config hook for any future headers / auth tokens
    return config;
  },
  (error) => {
    console.error("[Axios Request Error]:", error);
    return Promise.reject(error);
  }
);

// Response Interceptor: Standardizes error handling
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      console.warn(
        `[Axios Response Error] ${error.config?.url} returned status ${error.response?.status}:`,
        error.message
      );
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
