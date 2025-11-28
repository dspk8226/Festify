import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// SecureStore keys (no @ symbol allowed)
const AUTH_TOKEN_KEY = 'festify_auth_token';
// AsyncStorage keys (can use @)
const USER_DATA_KEY = '@festify_user_data';
const EVENTS_CACHE_KEY = '@festify_events_cache';
const REGISTRATIONS_CACHE_KEY = '@festify_registrations_cache';

// Secure Storage for sensitive data
export const secureStorage = {
  async setItem(key: string, value: string): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        window.localStorage.setItem(key, value);
        return;
      }
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.error('Error saving to secure storage:', error);
      throw error;
    }
  },

  async getItem(key: string): Promise<string | null> {
    try {
      if (Platform.OS === 'web') {
        return window.localStorage.getItem(key);
      }
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.error('Error reading from secure storage:', error);
      return null;
    }
  },

  async removeItem(key: string): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        window.localStorage.removeItem(key);
        return;
      }
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.error('Error removing from secure storage:', error);
    }
  },
};

// Regular Storage for non-sensitive data
export const storage = {
  async setItem(key: string, value: string): Promise<void> {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.error('Error saving to storage:', error);
      throw error;
    }
  },

  async getItem(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(key);
    } catch (error) {
      console.error('Error reading from storage:', error);
      return null;
    }
  },

  async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from storage:', error);
    }
  },

  async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  },
};

// Auth storage helpers
export const authStorage = {
  async saveToken(token: string): Promise<void> {
    await secureStorage.setItem(AUTH_TOKEN_KEY, token);
  },

  async getToken(): Promise<string | null> {
    return await secureStorage.getItem(AUTH_TOKEN_KEY);
  },

  async removeToken(): Promise<void> {
    await secureStorage.removeItem(AUTH_TOKEN_KEY);
  },

  async saveUser(user: any): Promise<void> {
    await storage.setItem(USER_DATA_KEY, JSON.stringify(user));
  },

  async getUser(): Promise<any | null> {
    const userData = await storage.getItem(USER_DATA_KEY);
    return userData ? JSON.parse(userData) : null;
  },

  async removeUser(): Promise<void> {
    await storage.removeItem(USER_DATA_KEY);
  },

  async clearAuth(): Promise<void> {
    await authStorage.removeToken();
    await authStorage.removeUser();
  },
};

// Cache helpers
export const cacheStorage = {
  async saveEvents(events: any[]): Promise<void> {
    await storage.setItem(EVENTS_CACHE_KEY, JSON.stringify(events));
  },

  async getEvents(): Promise<any[] | null> {
    const eventsData = await storage.getItem(EVENTS_CACHE_KEY);
    return eventsData ? JSON.parse(eventsData) : null;
  },

  async saveRegistrations(registrations: any[]): Promise<void> {
    await storage.setItem(REGISTRATIONS_CACHE_KEY, JSON.stringify(registrations));
  },

  async getRegistrations(): Promise<any[] | null> {
    const registrationsData = await storage.getItem(REGISTRATIONS_CACHE_KEY);
    return registrationsData ? JSON.parse(registrationsData) : null;
  },

  async clearCache(): Promise<void> {
    await storage.removeItem(EVENTS_CACHE_KEY);
    await storage.removeItem(REGISTRATIONS_CACHE_KEY);
  },
};

