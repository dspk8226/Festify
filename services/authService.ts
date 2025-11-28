import apiClient from './api';
import { API_ENDPOINTS } from '@/constants/api';
import { authStorage, storage } from '@/utils/storage';
import { User, RegisterData, LoginData, AuthResponse } from '@/types/user';
import { handleApiError } from './api';

// Mock data for development (replace with actual API calls)
const MOCK_USERS_KEY = '@festify_mock_users';

// Mock auth service (for development without backend)
export const mockAuthService = {
  async register(data: RegisterData): Promise<AuthResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Get existing mock users
    const existingUsersJson = await storage.getItem(MOCK_USERS_KEY);
    const existingUsers = existingUsersJson ? JSON.parse(existingUsersJson) : [];
    
    // Check if user exists
    if (existingUsers.find((u: any) => u.email === data.email)) {
      throw new Error('User already exists');
    }
    
    // Create new user
    const newUser: User = {
      id: `user_${Date.now()}`,
      email: data.email,
      name: data.name,
      role: data.role || 'student',
      studentId: data.studentId,
      department: data.department,
      year: data.year,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    // Save user
    existingUsers.push({ ...newUser, password: data.password });
    await storage.setItem(MOCK_USERS_KEY, JSON.stringify(existingUsers));
    
    // Generate mock token
    const token = `mock_token_${Date.now()}`;
    
    return {
      user: newUser,
      token,
    };
  },

  async login(data: LoginData): Promise<AuthResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Get existing mock users
    const existingUsersJson = await storage.getItem(MOCK_USERS_KEY);
    const existingUsers = existingUsersJson ? JSON.parse(existingUsersJson) : [];
    
    // Find user
    const userData = existingUsers.find((u: any) => u.email === data.email);
    if (!userData || userData.password !== data.password) {
      throw new Error('Invalid email or password');
    }
    
    // Remove password from user object
    const { password, ...user } = userData;
    
    // Generate mock token
    const token = `mock_token_${Date.now()}`;
    
    return {
      user,
      token,
    };
  },
};

// Real API service (when backend is ready)
export const authService = {
  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>(API_ENDPOINTS.AUTH.REGISTER, data);
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  async login(data: LoginData): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, data);
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      await authStorage.clearAuth();
    }
  },
};

// Use mock service for now (switch to real service when backend is ready)
// Set to false to use real API server (requires server to be running)
const USE_MOCK = false;

export default USE_MOCK ? mockAuthService : authService;

