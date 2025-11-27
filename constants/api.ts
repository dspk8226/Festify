// API Configuration
// For now, using mock/local storage. Replace with actual API URL when backend is ready
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';

export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  
  // Users
  USERS: {
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
    UPLOAD_AVATAR: '/users/avatar',
  },
  
  // Events
  EVENTS: {
    LIST: '/events',
    DETAILS: (id: string) => `/events/${id}`,
    CREATE: '/events',
    UPDATE: (id: string) => `/events/${id}`,
    DELETE: (id: string) => `/events/${id}`,
    SEARCH: '/events/search',
    BY_CATEGORY: (category: string) => `/events/category/${category}`,
    BY_ORGANIZER: (organizerId: string) => `/events/organizer/${organizerId}`,
  },
  
  // Registrations
  REGISTRATIONS: {
    REGISTER: (eventId: string) => `/events/${eventId}/register`,
    UNREGISTER: (eventId: string) => `/events/${eventId}/unregister`,
    MY_REGISTRATIONS: '/registrations/my',
    EVENT_REGISTRATIONS: (eventId: string) => `/events/${eventId}/registrations`,
  },
  
  // QR Passes
  QR_PASSES: {
    GENERATE: (eventId: string) => `/events/${eventId}/qr-pass`,
    VALIDATE: '/qr-passes/validate',
    MY_PASSES: '/qr-passes/my',
  },
  
  // Analytics
  ANALYTICS: {
    STUDENT: '/analytics/student',
    ORGANIZER: '/analytics/organizer',
    ADMIN: '/analytics/admin',
  },
};

// API Timeout
export const API_TIMEOUT = 10000; // 10 seconds

