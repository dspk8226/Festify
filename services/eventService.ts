import apiClient from './api';
import { API_ENDPOINTS } from '@/constants/api';
import { Event, EventRegistration } from '@/types/event';
import { handleApiError } from './api';
import { cacheStorage, authStorage } from '@/utils/storage';

// Mock events for development
let mockEvents: Event[] = [
  {
    id: '1',
    title: 'Tech Innovation Summit',
    description: 'Join us for a day of cutting-edge technology discussions and networking.',
    longDescription: 'The Tech Innovation Summit is our flagship event that showcases the latest advancements in technology.',
    category: 'Technology',
    date: '2024-12-20',
    time: '10:00 AM',
    endTime: '4:00 PM',
    venue: 'Main Auditorium',
    address: '123 University Ave, Campus',
    organizerId: 'org_1',
    organizerName: 'Computer Science Department',
    organizerContact: 'techsummit@university.edu',
    maxCapacity: 200,
    currentAttendees: 150,
    price: 'Free',
    requirements: ['Student ID', 'Laptop (optional)'],
    speakers: [
      { name: 'Dr. Sarah Chen', title: 'CTO, TechCorp' },
      { name: 'Alex Rodriguez', title: 'Senior Engineer, Google' },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'upcoming',
  },
  {
    id: '2',
    title: 'Cultural Festival 2024',
    description: 'Experience diverse cultures through food, music, performances, and interactive activities.',
    category: 'Cultural',
    date: '2024-12-25',
    time: '2:00 PM',
    endTime: '8:00 PM',
    venue: 'Central Plaza',
    address: 'Central Plaza, University Campus',
    organizerId: 'org_2',
    organizerName: 'Cultural Affairs Office',
    maxCapacity: 500,
    currentAttendees: 320,
    price: 'Free',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'upcoming',
  },
];

// Mock registrations
const MOCK_REGISTRATIONS_KEY = '@festify_mock_registrations';

const loadMockRegistrations = async (): Promise<EventRegistration[]> => {
  const storage = await import('@/utils/storage');
  const data = await storage.storage.getItem(MOCK_REGISTRATIONS_KEY);
  return data ? JSON.parse(data) : [];
};

const saveMockRegistrations = async (registrations: EventRegistration[]): Promise<void> => {
  const storage = await import('@/utils/storage');
  await storage.storage.setItem(MOCK_REGISTRATIONS_KEY, JSON.stringify(registrations));
};

// Mock event service
export const mockEventService = {
  async getEvents(): Promise<Event[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...mockEvents];
  },

  async getEvent(id: string): Promise<Event> {
    await new Promise(resolve => setTimeout(resolve, 200));
    const event = mockEvents.find(e => e.id === id);
    if (!event) throw new Error('Event not found');
    return event;
  },

  async createEvent(eventData: Partial<Event>): Promise<Event> {
    await new Promise(resolve => setTimeout(resolve, 500));
    const user = await authStorage.getUser();
    
    const newEvent: Event = {
      id: `event_${Date.now()}`,
      title: eventData.title!,
      description: eventData.description!,
      category: eventData.category!,
      date: eventData.date!,
      time: eventData.time!,
      venue: eventData.venue!,
      organizerId: user?.id || 'unknown',
      organizerName: user?.name || 'Unknown',
      maxCapacity: eventData.maxCapacity || 100,
      currentAttendees: 0,
      price: eventData.price || 'Free',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'upcoming',
      ...eventData,
    };
    
    mockEvents.push(newEvent);
    return newEvent;
  },

  async registerForEvent(eventId: string): Promise<EventRegistration> {
    await new Promise(resolve => setTimeout(resolve, 400));
    const user = await authStorage.getUser();
    if (!user) throw new Error('User not authenticated');
    
    const mockRegistrations = await loadMockRegistrations();
    
    // Check if already registered
    const existing = mockRegistrations.find(
      r => r.eventId === eventId && r.userId === user.id
    );
    if (existing) throw new Error('Already registered');
    
    // Find event
    const event = mockEvents.find(e => e.id === eventId);
    if (!event) throw new Error('Event not found');
    
    if (event.currentAttendees >= event.maxCapacity) {
      throw new Error('Event is full');
    }
    
    // Create registration
    const registration: EventRegistration = {
      id: `reg_${Date.now()}`,
      eventId,
      userId: user.id,
      registeredAt: new Date().toISOString(),
      checkedIn: false,
    };
    
    mockRegistrations.push(registration);
    await saveMockRegistrations(mockRegistrations);
    
    // Update event
    event.currentAttendees += 1;
    if (!event.registeredUsers) event.registeredUsers = [];
    event.registeredUsers.push(user.id);
    
    return registration;
  },

  async getMyRegistrations(): Promise<EventRegistration[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const user = await authStorage.getUser();
    if (!user) return [];
    
    const mockRegistrations = await loadMockRegistrations();
    return mockRegistrations.filter(r => r.userId === user.id);
  },
};

// Real API service (when backend is ready)
export const eventService = {
  async getEvents(): Promise<Event[]> {
    try {
      const response = await apiClient.get<Event[]>(API_ENDPOINTS.EVENTS.LIST);
      await cacheStorage.saveEvents(response.data);
      return response.data;
    } catch (error) {
      // Try to return cached data
      const cached = await cacheStorage.getEvents();
      if (cached) return cached;
      throw new Error(handleApiError(error));
    }
  },

  async getEvent(id: string): Promise<Event> {
    try {
      const response = await apiClient.get<Event>(API_ENDPOINTS.EVENTS.DETAILS(id));
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  async createEvent(eventData: Partial<Event>): Promise<Event> {
    try {
      const response = await apiClient.post<Event>(API_ENDPOINTS.EVENTS.CREATE, eventData);
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  async registerForEvent(eventId: string): Promise<EventRegistration> {
    try {
      const response = await apiClient.post<EventRegistration>(
        API_ENDPOINTS.REGISTRATIONS.REGISTER(eventId)
      );
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  async getMyRegistrations(): Promise<EventRegistration[]> {
    try {
      const response = await apiClient.get<EventRegistration[]>(
        API_ENDPOINTS.REGISTRATIONS.MY_REGISTRATIONS
      );
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};

// Use mock service for now
const USE_MOCK = true;

export default USE_MOCK ? mockEventService : eventService;

