import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator, RefreshControl, Alert } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../../src/theme/theme";
import { useAuth } from "@/hooks/useAuth";
import { useEvents } from "@/hooks/useEvents";
import eventService from "@/services/eventService";
import { Event } from "@/types/event";

export default function OrganizerDashboardScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { events: allEvents, isLoading: eventsLoading, refetch: refetchEvents } = useEvents();
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filter events created by this organizer
  const myEvents = allEvents.filter(event => event.organizerId === user?.id);
  
  // Get upcoming events
  const now = new Date();
  const upcomingEvents = myEvents.filter(event => new Date(event.date) >= now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  // Get past events
  const pastEvents = myEvents.filter(event => new Date(event.date) < now)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Calculate stats
  const totalRegistrations = myEvents.reduce((sum, event) => sum + event.currentAttendees, 0);
  const totalCapacity = myEvents.reduce((sum, event) => sum + event.maxCapacity, 0);
  const averageAttendance = myEvents.length > 0 
    ? Math.round((totalRegistrations / totalCapacity) * 100) 
    : 0;

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetchEvents();
    setIsRefreshing(false);
  };

  const handleDeleteEvent = (eventId: string, eventTitle: string) => {
    Alert.alert(
      "Delete Event",
      `Are you sure you want to delete "${eventTitle}"? This action cannot be undone and will also remove all registrations for this event.`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await eventService.deleteEvent(eventId);
              Alert.alert("Success", "Event deleted successfully");
              await refetchEvents();
            } catch (error: any) {
              Alert.alert("Error", error.message || "Failed to delete event");
            }
          },
        },
      ]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getCategoryEmoji = (category: string) => {
    switch (category) {
      case "Technology": return "💻";
      case "Cultural": return "🎭";
      case "Career": return "💼";
      case "Sports": return "⚽";
      case "Arts": return "🎨";
      default: return "🎉";
    }
  };

  if (eventsLoading && myEvents.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading dashboard...</Text>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container} 
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Organizer Dashboard</Text>
        <Text style={styles.headerSubtitle}>Manage your events</Text>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="calendar" size={32} color={COLORS.primary} />
          <Text style={styles.statNumber}>{myEvents.length}</Text>
          <Text style={styles.statLabel}>Total Events</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="account-group" size={32} color={COLORS.accent} />
          <Text style={styles.statNumber}>{totalRegistrations}</Text>
          <Text style={styles.statLabel}>Registrations</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="chart-line" size={32} color={COLORS.success} />
          <Text style={styles.statNumber}>{averageAttendance}%</Text>
          <Text style={styles.statLabel}>Avg. Attendance</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="calendar-clock" size={32} color={COLORS.info} />
          <Text style={styles.statNumber}>{upcomingEvents.length}</Text>
          <Text style={styles.statLabel}>Upcoming</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.quickActionCard}
            onPress={() => router.push("/organizer/create-event")}
          >
            <MaterialCommunityIcons name="plus-circle" size={32} color={COLORS.primary} />
            <Text style={styles.quickActionText}>Create Event</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.quickActionCard}
            onPress={() => router.push("/organizer/scanner")}
          >
            <MaterialCommunityIcons name="qrcode-scan" size={32} color={COLORS.accent} />
            <Text style={styles.quickActionText}>Scan QR</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Upcoming Events */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
          <TouchableOpacity onPress={() => router.push("/organizer/create-event")}>
            <Text style={styles.seeAllText}>+ New</Text>
          </TouchableOpacity>
        </View>
        {upcomingEvents.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="calendar-blank" size={64} color={COLORS.textLight} />
            <Text style={styles.emptyStateText}>No upcoming events</Text>
            <Text style={styles.emptyStateSubtext}>Create your first event to get started!</Text>
            <TouchableOpacity 
              style={styles.createButton}
              onPress={() => router.push("/organizer/create-event")}
            >
              <Text style={styles.createButtonText}>Create Event</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.eventsList}>
            {upcomingEvents.slice(0, 5).map((event) => (
              <TouchableOpacity
                key={event.id}
                style={styles.eventCard}
                onPress={() => router.push(`/events/${event.id}`)}
              >
                <View style={styles.eventHeader}>
                  <View style={styles.eventImage}>
                    <Text style={styles.eventEmoji}>{getCategoryEmoji(event.category)}</Text>
                  </View>
                  <View style={styles.eventInfo}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <Text style={styles.eventCategory}>{event.category}</Text>
                    <Text style={styles.eventDate}>{formatDate(event.date)} • {event.time}</Text>
                    <View style={styles.eventStats}>
                      <View style={styles.statBadge}>
                        <MaterialCommunityIcons name="account-group" size={14} color={COLORS.primary} />
                        <Text style={styles.statBadgeText}>
                          {event.currentAttendees}/{event.maxCapacity}
                        </Text>
                      </View>
                      <View style={styles.statBadge}>
                        <MaterialCommunityIcons name="map-marker" size={14} color={COLORS.textSecondary} />
                        <Text style={styles.statBadgeText}>{event.venue}</Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.eventActions}>
                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => handleDeleteEvent(event.id, event.title)}
                    >
                      <MaterialCommunityIcons name="delete" size={18} color={COLORS.error} />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.manageButton}
                      onPress={() => router.push(`/organizer/event/${event.id}`)}
                    >
                      <MaterialCommunityIcons name="cog" size={20} color={COLORS.primary} />
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Past Events</Text>
          <View style={styles.eventsList}>
            {pastEvents.slice(0, 3).map((event) => (
              <TouchableOpacity
                key={event.id}
                style={[styles.eventCard, styles.eventCardPast]}
                onPress={() => router.push(`/events/${event.id}`)}
              >
                <View style={styles.eventHeader}>
                  <View style={styles.eventImage}>
                    <Text style={styles.eventEmoji}>{getCategoryEmoji(event.category)}</Text>
                  </View>
                  <View style={styles.eventInfo}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <Text style={styles.eventCategory}>{event.category}</Text>
                    <Text style={styles.eventDate}>{formatDate(event.date)} • {event.time}</Text>
                    <View style={styles.completedBadge}>
                      <MaterialCommunityIcons name="check-circle" size={16} color={COLORS.success} />
                      <Text style={styles.completedText}>
                        {event.currentAttendees} attended
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDeleteEvent(event.id, event.title)}
                  >
                    <MaterialCommunityIcons name="delete" size={18} color={COLORS.error} />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: SPACING.md,
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: SPACING.xs,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#E5E7EB",
  },
  statsSection: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: COLORS.card,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  statCard: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.primary,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
  section: {
    padding: SPACING.md,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: SPACING.md,
  },
  seeAllText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "600",
  },
  quickActions: {
    flexDirection: "row",
    gap: SPACING.md,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.md,
  },
  quickActionText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "600",
    marginTop: SPACING.sm,
    textAlign: "center",
  },
  eventsList: {
    gap: SPACING.md,
  },
  eventCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  eventCardPast: {
    opacity: 0.8,
  },
  eventHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  eventImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: SPACING.md,
  },
  eventEmoji: {
    fontSize: 24,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  eventCategory: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "600",
    marginBottom: SPACING.xs,
  },
  eventDate: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  eventStats: {
    flexDirection: "row",
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  statBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.backgroundSecondary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
    gap: SPACING.xs,
  },
  statBadgeText: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: "600",
  },
  eventActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  deleteButton: {
    padding: SPACING.sm,
  },
  manageButton: {
    padding: SPACING.sm,
  },
  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.backgroundSecondary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
    gap: SPACING.xs,
    marginTop: SPACING.xs,
    alignSelf: "flex-start",
  },
  completedText: {
    fontSize: 12,
    color: COLORS.success,
    fontWeight: "600",
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    padding: SPACING.xl * 2,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
    marginTop: SPACING.md,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
    textAlign: "center",
    marginBottom: SPACING.lg,
  },
  createButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  createButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

