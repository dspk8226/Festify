import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator, RefreshControl, Alert } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../src/theme/theme";
import { useAuth } from "@/hooks/useAuth";
import { useEvents, useMyRegistrations } from "@/hooks/useEvents";
import { Event } from "@/types/event";

const { width } = Dimensions.get('window');

export default function QRPassesScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { events: allEvents, isLoading: eventsLoading, refetch: refetchEvents } = useEvents();
  const { registrations, isLoading: registrationsLoading, refetch: refetchRegistrations } = useMyRegistrations();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');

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
  const registeredEvents = allEvents.filter(event => 
    registrations.some(reg => reg.eventId === event.id.toString())
  );

  // Filter events
  const now = new Date();
  const filteredEvents = registeredEvents.filter(event => {
    const eventDate = new Date(event.date);
    if (filter === 'upcoming') return eventDate >= now;
    if (filter === 'past') return eventDate < now;
    return true;
  }).sort((a, b) => {
    if (filter === 'past') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading QR passes...</Text>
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
        <Text style={styles.headerTitle}>My QR Passes</Text>
        <Text style={styles.headerSubtitle}>Your digital event passes</Text>
      </View>

      {/* Filter Buttons */}
      <View style={styles.filterSection}>
        {[
          { label: "All", value: "all" as const },
          { label: "Upcoming", value: "upcoming" as const },
          { label: "Past", value: "past" as const },
        ].map((filterOption) => (
          <TouchableOpacity
            key={filterOption.value}
            style={[
              styles.filterChip,
              filter === filterOption.value && styles.filterChipActive
            ]}
            onPress={() => setFilter(filterOption.value)}
          >
            <Text style={[
              styles.filterChipText,
              filter === filterOption.value && styles.filterChipTextActive
            ]}>
              {filterOption.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Passes List */}
      {filteredEvents.length === 0 ? (
        <View style={styles.emptyState}>
          <MaterialCommunityIcons name="qrcode" size={64} color={COLORS.textLight} />
          <Text style={styles.emptyStateText}>No QR passes found</Text>
          <Text style={styles.emptyStateSubtext}>
            {filter === 'upcoming' 
              ? "You don't have any upcoming event passes"
              : filter === 'past'
              ? "You don't have any past event passes"
              : "Register for events to get QR passes"}
          </Text>
          <TouchableOpacity 
            style={styles.exploreButton}
            onPress={() => router.push("/events")}
          >
            <Text style={styles.exploreButtonText}>Browse Events</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.passesList}>
          {filteredEvents.map((event) => {
            const isPast = new Date(event.date) < now;
            const registration = registrations.find(reg => reg.eventId === event.id);
            
            return (
              <TouchableOpacity
                key={event.id}
                style={styles.passCard}
                onPress={() => router.push(`/events/qrpass?eventId=${event.id}`)}
              >
                <View style={styles.passCardHeader}>
                  <View style={styles.passImage}>
                    <Text style={styles.passEmoji}>{getCategoryEmoji(event.category)}</Text>
                  </View>
                  <View style={styles.passInfo}>
                    <Text style={styles.passTitle}>{event.title}</Text>
                    <Text style={styles.passCategory}>{event.category}</Text>
                    <View style={styles.passDetails}>
                      <MaterialCommunityIcons name="calendar" size={14} color={COLORS.textSecondary} />
                      <Text style={styles.passDetailText}>{formatDate(event.date)} • {event.time}</Text>
                    </View>
                    <View style={styles.passDetails}>
                      <MaterialCommunityIcons name="map-marker" size={14} color={COLORS.textSecondary} />
                      <Text style={styles.passDetailText}>{event.venue}</Text>
                    </View>
                  </View>
                  <View style={[
                    styles.passStatus,
                    isPast ? styles.passStatusPast : styles.passStatusUpcoming
                  ]}>
                    <MaterialCommunityIcons 
                      name={isPast ? "check-circle" : "qrcode"} 
                      size={24} 
                      color={isPast ? COLORS.success : COLORS.primary} 
                    />
                    <Text style={[
                      styles.passStatusText,
                      isPast && styles.passStatusTextPast
                    ]}>
                      {isPast ? "Completed" : "Active"}
                    </Text>
                  </View>
                </View>
                
                <View style={styles.passActions}>
                  <TouchableOpacity
                    style={styles.viewPassButton}
                    onPress={() => router.push(`/events/qrpass?eventId=${event.id}`)}
                  >
                    <MaterialCommunityIcons name="qrcode" size={20} color="#fff" />
                    <Text style={styles.viewPassButtonText}>View Pass</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.eventButton}
                    onPress={() => router.push(`/events/${event.id}` as any)}
                  >
                    <MaterialCommunityIcons name="information" size={20} color={COLORS.primary} />
                    <Text style={styles.eventButtonText}>Details</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* Info Section */}
      <View style={styles.infoSection}>
        <MaterialCommunityIcons name="information" size={32} color={COLORS.info} />
        <Text style={styles.infoTitle}>About QR Passes</Text>
        <Text style={styles.infoText}>
          Your QR passes are automatically generated when you register for an event. 
          Show them at the event entrance for quick check-in.
        </Text>
      </View>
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
  filterSection: {
    flexDirection: "row",
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  filterChip: {
    flex: 1,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
  },
  filterChipTextActive: {
    color: "#fff",
  },
  passesList: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
  passCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    ...SHADOWS.md,
  },
  passCardHeader: {
    flexDirection: "row",
    marginBottom: SPACING.md,
  },
  passImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: SPACING.md,
  },
  passEmoji: {
    fontSize: 28,
  },
  passInfo: {
    flex: 1,
  },
  passTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  passCategory: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "600",
    marginBottom: SPACING.xs,
  },
  passDetails: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  passDetailText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
  },
  passStatus: {
    alignItems: "center",
    justifyContent: "center",
  },
  passStatusUpcoming: {
    // Active pass styling
  },
  passStatusPast: {
    opacity: 0.7,
  },
  passStatusText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: "600",
    marginTop: SPACING.xs,
  },
  passStatusTextPast: {
    color: COLORS.success,
  },
  passActions: {
    flexDirection: "row",
    gap: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.md,
  },
  viewPassButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.xs,
  },
  viewPassButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  eventButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.backgroundSecondary,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.primary,
    gap: SPACING.xs,
  },
  eventButtonText: {
    color: COLORS.primary,
    fontSize: 14,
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
  exploreButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  exploreButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  infoSection: {
    backgroundColor: COLORS.card,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.sm,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  infoText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
});

