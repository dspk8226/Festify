import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator, RefreshControl, Alert } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../src/theme/theme";
import { useAuth } from "@/hooks/useAuth";
import { useEvents, useMyRegistrations } from "@/hooks/useEvents";

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { events: allEvents, isLoading: eventsLoading, refetch: refetchEvents } = useEvents();
  const { registrations, isLoading: registrationsLoading, refetch: refetchRegistrations } = useMyRegistrations();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const isLoading = eventsLoading || registrationsLoading;

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await Promise.all([refetchEvents(), refetchRegistrations()]);
    setIsRefreshing(false);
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

  // Get registered events
  const registeredEvents = allEvents.filter(event => {
    return registrations.some(reg => {
      // Match event IDs - handle both string and number comparisons
      const regEventId = String(reg.eventId);
      const eventId = String(event.id);
      return regEventId === eventId;
    });
  });

  // Get upcoming events (registered and not passed)
  const now = new Date();
  const upcomingEvents = registeredEvents.filter(event => 
    new Date(event.date) >= now
  ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Get past events
  const pastEvents = registeredEvents.filter(event => 
    new Date(event.date) < now
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Get events happening soon (next 7 days)
  const weekFromNow = new Date(now);
  weekFromNow.setDate(weekFromNow.getDate() + 7);
  const upcomingThisWeek = upcomingEvents.filter(event => 
    new Date(event.date) <= weekFromNow
  );

  if (isLoading && allEvents.length === 0 && registrations.length === 0) {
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
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileAvatarText}>
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </Text>
        </View>
        <Text style={styles.profileName}>{user?.name || "User"}</Text>
        <Text style={styles.profileEmail}>{user?.email}</Text>
        {user?.studentId && (
          <Text style={styles.profileStudentId}>ID: {user.studentId}</Text>
        )}
        <TouchableOpacity 
          style={styles.editProfileButton}
          onPress={() => router.push("/profile")}
        >
          <MaterialCommunityIcons name="pencil" size={16} color={COLORS.primary} />
          <Text style={styles.editProfileText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="calendar-check" size={32} color={COLORS.primary} />
          <Text style={styles.statNumber}>{registeredEvents.length}</Text>
          <Text style={styles.statLabel}>Registered</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="calendar-clock" size={32} color={COLORS.accent} />
          <Text style={styles.statNumber}>{upcomingEvents.length}</Text>
          <Text style={styles.statLabel}>Upcoming</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="calendar-check-outline" size={32} color={COLORS.success} />
          <Text style={styles.statNumber}>{pastEvents.length}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="qrcode" size={32} color={COLORS.info} />
          <Text style={styles.statNumber}>{registeredEvents.length}</Text>
          <Text style={styles.statLabel}>QR Passes</Text>
        </View>
      </View>

      {/* Upcoming This Week */}
      {upcomingThisWeek.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Coming Up This Week</Text>
            <TouchableOpacity onPress={() => router.push("/events")}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.eventsHorizontal}>
            {upcomingThisWeek.slice(0, 5).map((event) => (
              <TouchableOpacity
                key={event.id}
                style={styles.eventCardSmall}
                onPress={() => router.push(`/events/${event.id}`)}
              >
                <View style={styles.eventCardSmallHeader}>
                  <Text style={styles.eventCardSmallEmoji}>{getCategoryEmoji(event.category)}</Text>
                  <View style={styles.eventCardSmallBadge}>
                    <Text style={styles.eventCardSmallBadgeText}>Registered</Text>
                  </View>
                </View>
                <Text style={styles.eventCardSmallTitle} numberOfLines={2}>{event.title}</Text>
                <Text style={styles.eventCardSmallDate}>{formatDate(event.date)}</Text>
                <Text style={styles.eventCardSmallVenue}>{event.venue}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* My Registered Events */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Registered Events</Text>
          <TouchableOpacity onPress={() => router.push("/events")}>
            <Text style={styles.seeAllText}>Browse More</Text>
          </TouchableOpacity>
        </View>
        {upcomingEvents.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="calendar-blank" size={64} color={COLORS.textLight} />
            <Text style={styles.emptyStateText}>No upcoming events</Text>
            <Text style={styles.emptyStateSubtext}>Start exploring and register for events!</Text>
            <TouchableOpacity 
              style={styles.exploreButton}
              onPress={() => router.push("/events")}
            >
              <Text style={styles.exploreButtonText}>Explore Events</Text>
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
                    <Text style={styles.eventVenue}>{event.venue}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.qrButton}
                    onPress={() => router.push(`/events/qrpass?eventId=${event.id}` as any)}
                  >
                    <MaterialCommunityIcons name="qrcode" size={24} color={COLORS.primary} />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Event History */}
      {pastEvents.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Event History</Text>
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
                    <Text style={styles.eventVenue}>{event.venue}</Text>
                  </View>
                  <View style={styles.completedBadge}>
                    <MaterialCommunityIcons name="check-circle" size={20} color={COLORS.success} />
                    <Text style={styles.completedText}>Completed</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.quickActionCard}
            onPress={() => router.push("/events")}
          >
            <MaterialCommunityIcons name="calendar-plus" size={32} color={COLORS.primary} />
            <Text style={styles.quickActionText}>Browse Events</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.quickActionCard}
            onPress={() => router.push("/qr-passes")}
          >
            <MaterialCommunityIcons name="qrcode-scan" size={32} color={COLORS.accent} />
            <Text style={styles.quickActionText}>My QR Passes</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Organizer Tools (visible for Admin/Organizer) */}
      {(user?.role === 'organizer' || user?.role === 'admin') && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Organizer Tools</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => router.push("/organizer/dashboard")}
            >
              <MaterialCommunityIcons name="cog" size={32} color={COLORS.primary} />
              <Text style={styles.quickActionText}>Organizer Dashboard</Text>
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
  profileHeader: {
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
    alignItems: "center",
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md,
  },
  profileAvatarText: {
    fontSize: 32,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  profileName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: SPACING.xs,
  },
  profileEmail: {
    fontSize: 14,
    color: "#E5E7EB",
    marginBottom: SPACING.xs,
  },
  profileStudentId: {
    fontSize: 12,
    color: "#E5E7EB",
    marginBottom: SPACING.md,
  },
  editProfileButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.xs,
  },
  editProfileText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "600",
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
  eventsHorizontal: {
    marginBottom: SPACING.sm,
  },
  eventCardSmall: {
    width: 180,
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    marginRight: SPACING.md,
    ...SHADOWS.sm,
  },
  eventCardSmallHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  eventCardSmallEmoji: {
    fontSize: 32,
  },
  eventCardSmallBadge: {
    backgroundColor: COLORS.success,
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.sm,
  },
  eventCardSmallBadgeText: {
    fontSize: 10,
    color: "#fff",
    fontWeight: "600",
  },
  eventCardSmallTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  eventCardSmallDate: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  eventCardSmallVenue: {
    fontSize: 12,
    color: COLORS.textSecondary,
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
    marginBottom: 2,
  },
  eventVenue: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  qrButton: {
    padding: SPACING.sm,
  },
  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.backgroundSecondary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
    gap: SPACING.xs,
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
  },
  exploreButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginTop: SPACING.lg,
  },
  exploreButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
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
});

