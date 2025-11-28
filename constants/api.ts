// API Configuration
// Uses EXPO_PUBLIC_API_URL when provided; falls back to localhost.
// On Android emulator, automatically swap localhost to 10.0.2.2 to avoid network errors.
import { Platform } from 'react-native';

const DEFAULT_BASE = 'http://localhost:4000/api';
let resolvedBase = process.env.EXPO_PUBLIC_API_URL || DEFAULT_BASE;

// Android emulator cannot reach host "localhost" on the PC; use 10.0.2.2
if (Platform.OS === 'android' && resolvedBase.includes('localhost')) {
  resolvedBase = resolvedBase.replace('localhost', '10.0.2.2');
}

export const API_BASE_URL = resolvedBase;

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
    CHECK_IN: (registrationId: string) => `/registrations/${registrationId}/check-in`,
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

