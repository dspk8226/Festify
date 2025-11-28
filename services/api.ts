import axios, { AxiosInstance, AxiosError } from 'axios';
import { API_BASE_URL, API_TIMEOUT } from '@/constants/api';
import { authStorage } from '@/utils/storage';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await authStorage.getToken();
      if (token) {
        // Remove 'Bearer ' prefix if it exists (some tokens might already have it)
        const cleanToken = token.startsWith('Bearer ') ? token.slice(7) : token;
        config.headers.Authorization = `Bearer ${cleanToken}`;
      }
    } catch (error) {
      console.error('Error getting auth token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid, clear auth
      console.warn('Unauthorized request - clearing auth data');
      await authStorage.clearAuth();
      // Provide a more helpful error message
      const errorMessage = error.response?.data && typeof error.response.data === 'object' && 'message' in error.response.data
        ? error.response.data.message
        : 'Session expired. Please log in again.';
      return Promise.reject(new Error(errorMessage));
    }
    return Promise.reject(error);
  }
);

export default apiClient;

// API Error Handler
export const handleApiError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string }>;
    
    // Check for network errors (server not running, connection refused, etc.)
    if (axiosError.code === 'ECONNREFUSED' || axiosError.code === 'ERR_NETWORK' || axiosError.message.includes('Network Error')) {
      return 'Cannot connect to server. Please make sure the server is running (npm run server) and check your network connection.';
    }
    
    // Check for timeout errors
    if (axiosError.code === 'ECONNABORTED' || axiosError.message.includes('timeout')) {
      return 'Request timed out. Please check your network connection and try again.';
    }
    
    // Check for specific HTTP error responses
    if (axiosError.response) {
      const status = axiosError.response.status;
      const data = axiosError.response.data;
      
      if (status === 401) {
        return data?.message || 'Invalid email or password';
      }
      
      if (status === 404) {
        return 'Server endpoint not found. Please check if the server is running correctly.';
      }
      
      if (status === 500) {
        return 'Server error. Please try again later.';
      }
      
      // Return server's error message if available
      if (data && typeof data === 'object' && 'message' in data) {
        return data.message as string;
      }
    }
    
    // Return axios error message
    return axiosError.message || 'An error occurred';
  }
  
  // Handle non-axios errors
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'An unexpected error occurred. Please try again.';
};

