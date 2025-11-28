import * as Calendar from 'expo-calendar';
import { Platform } from 'react-native';
import { Event } from '@/types/event';

export const calendarService = {
  async requestPermissions(): Promise<boolean> {
    const { status } = await Calendar.requestCalendarPermissionsAsync();
    return status === 'granted';
  },

  async getCalendars(): Promise<Calendar.Calendar[]> {
    const calendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);
    return calendars;
  },

  async createEventCalendar(): Promise<string | null> {
    try {
      const defaultCalendarSource =
        Platform.OS === 'ios'
          ? await Calendar.getDefaultCalendarAsync()
          : { isLocalAccount: true, name: 'Festify' };

      const calendarId = await Calendar.createCalendarAsync({
        title: 'Festify Events',
        color: '#4A90E2',
        entityType: Calendar.EntityTypes.EVENT,
        sourceId: defaultCalendarSource.id,
        source: defaultCalendarSource,
        name: 'Festify',
        ownerAccount: 'personal',
        timeZone: 'UTC',
        accessLevel: Calendar.CalendarAccessLevel.READ,
      });

      return calendarId;
    } catch (error) {
      console.error('Error creating calendar:', error);
      return null;
    }
  },

  async addEventToCalendar(event: Event, calendarId?: string): Promise<string | null> {
    try {
      let targetCalendarId = calendarId;

      if (!targetCalendarId) {
        // Get or create Festify calendar
        const calendars = await this.getCalendars();
        let festifyCalendar = calendars.find(cal => cal.title === 'Festify Events');

        if (!festifyCalendar) {
          const newCalendarId = await this.createEventCalendar();
          if (!newCalendarId) {
            // Fallback to default calendar
            const defaultCalendar = await Calendar.getDefaultCalendarAsync();
            targetCalendarId = defaultCalendar.id;
          } else {
            targetCalendarId = newCalendarId;
          }
        } else {
          targetCalendarId = festifyCalendar.id;
        }
      }

      const startDate = new Date(`${event.date}T${event.time}`);
      const endDate = event.endTime
        ? new Date(`${event.date}T${event.endTime}`)
        : new Date(startDate.getTime() + 2 * 60 * 60 * 1000); // Default 2 hours

      const eventId = await Calendar.createEventAsync(targetCalendarId, {
        title: event.title,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        timeZone: 'UTC',
        notes: event.description,
        location: event.venue + (event.address ? `, ${event.address}` : ''),
        alarms: [
          {
            relativeOffset: -24 * 60, // 24 hours before
            method: Calendar.AlarmMethod.ALERT,
          },
        ],
      });

      return eventId;
    } catch (error) {
      console.error('Error adding event to calendar:', error);
      return null;
    }
  },

  async removeEventFromCalendar(eventId: string): Promise<void> {
    try {
      await Calendar.deleteEventAsync(eventId);
    } catch (error) {
      console.error('Error removing event from calendar:', error);
    }
  },
};

export default calendarService;

