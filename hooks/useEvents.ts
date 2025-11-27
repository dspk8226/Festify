import { useState, useEffect } from 'react';
import eventService from '@/services/eventService';
import { Event, EventRegistration } from '@/types/event';

export const useEvents = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const loadedEvents = await eventService.getEvents();
      setEvents(loadedEvents);
    } catch (err: any) {
      setError(err.message || 'Failed to load events');
    } finally {
      setIsLoading(false);
    }
  };

  return { events, isLoading, error, refetch: loadEvents };
};

export const useMyRegistrations = () => {
  const [registrations, setRegistrations] = useState<EventRegistration[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadRegistrations();
  }, []);

  const loadRegistrations = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const loadedRegistrations = await eventService.getMyRegistrations();
      setRegistrations(loadedRegistrations);
    } catch (err: any) {
      setError(err.message || 'Failed to load registrations');
    } finally {
      setIsLoading(false);
    }
  };

  const isRegisteredForEvent = (eventId: string): boolean => {
    // Handle both string and number event IDs
    return registrations.some(reg => {
      const regEventId = String(reg.eventId);
      const checkEventId = String(eventId);
      return regEventId === checkEventId;
    });
  };

  return { registrations, isLoading, error, refetch: loadRegistrations, isRegisteredForEvent };
};

