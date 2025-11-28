import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../src/theme/theme";
import { useAuth } from "@/hooks/useAuth";
import { useEvents, useMyRegistrations } from "@/hooks/useEvents";

export default function AnalyticsScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { events: allEvents, isLoading: eventsLoading } = useEvents();
  const { registrations, isLoading: registrationsLoading } = useMyRegistrations();

  const isLoading = eventsLoading || registrationsLoading;

  // Calculate student analytics
  const registeredEvents = allEvents.filter(event => 
    registrations.some(reg => reg.eventId === event.id.toString() || reg.eventId === event.id)
  );

  const now = new Date();
  const upcomingEvents = registeredEvents.filter(event => new Date(event.date) >= now);
  const pastEvents = registeredEvents.filter(event => new Date(event.date) < now);

  // Calculate organizer analytics
  const myEvents = allEvents.filter(event => event.organizerId === user?.id);
  const totalRegistrations = myEvents.reduce((sum, event) => sum + event.currentAttendees, 0);
  const totalCapacity = myEvents.reduce((sum, event) => sum + event.maxCapacity, 0);
  const averageAttendance = myEvents.length > 0 
    ? Math.round((totalRegistrations / totalCapacity) * 100) 
    : 0;

  // Category breakdown
  const categoryStats = registeredEvents.reduce((acc, event) => {
    acc[event.category] = (acc[event.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading analytics...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Analytics</Text>
        <Text style={styles.headerSubtitle}>
          {user?.role === 'organizer' ? 'Event Performance' : 'Your Event Activity'}
        </Text>
      </View>

      {user?.role === 'organizer' ? (
        /* Organizer Analytics */
        <>
          {/* Key Metrics */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Key Metrics</Text>
            <View style={styles.metricsGrid}>
              <View style={styles.metricCard}>
                <MaterialCommunityIcons name="calendar" size={32} color={COLORS.primary} />
                <Text style={styles.metricValue}>{myEvents.length}</Text>
                <Text style={styles.metricLabel}>Total Events</Text>
              </View>
              <View style={styles.metricCard}>
                <MaterialCommunityIcons name="account-group" size={32} color={COLORS.accent} />
                <Text style={styles.metricValue}>{totalRegistrations}</Text>
                <Text style={styles.metricLabel}>Total Registrations</Text>
              </View>
              <View style={styles.metricCard}>
                <MaterialCommunityIcons name="chart-line" size={32} color={COLORS.success} />
                <Text style={styles.metricValue}>{averageAttendance}%</Text>
                <Text style={styles.metricLabel}>Avg. Attendance</Text>
              </View>
              <View style={styles.metricCard}>
                <MaterialCommunityIcons name="trending-up" size={32} color={COLORS.info} />
                <Text style={styles.metricValue}>
                  {totalCapacity > 0 ? Math.round((totalRegistrations / totalCapacity) * 100) : 0}%
                </Text>
                <Text style={styles.metricLabel}>Fill Rate</Text>
              </View>
            </View>
          </View>

          {/* Event Performance */}
          {myEvents.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Event Performance</Text>
              {myEvents.slice(0, 5).map((event) => {
                const fillRate = Math.round((event.currentAttendees / event.maxCapacity) * 100);
                return (
                  <View key={event.id} style={styles.performanceCard}>
                    <Text style={styles.performanceTitle}>{event.title}</Text>
                    <View style={styles.performanceStats}>
                      <View style={styles.performanceStat}>
                        <Text style={styles.performanceStatValue}>{event.currentAttendees}</Text>
                        <Text style={styles.performanceStatLabel}>Registered</Text>
                      </View>
                      <View style={styles.performanceStat}>
                        <Text style={styles.performanceStatValue}>{fillRate}%</Text>
                        <Text style={styles.performanceStatLabel}>Fill Rate</Text>
                      </View>
                    </View>
                    <View style={styles.progressBar}>
                      <View 
                        style={[
                          styles.progressFill, 
                          { width: `${Math.min(fillRate, 100)}%` }
                        ]} 
                      />
                    </View>
                  </View>
                );
              })}
            </View>
          )}
        </>
      ) : (
        /* Student Analytics */
        <>
          {/* Activity Overview */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Activity Overview</Text>
            <View style={styles.metricsGrid}>
              <View style={styles.metricCard}>
                <MaterialCommunityIcons name="calendar-check" size={32} color={COLORS.primary} />
                <Text style={styles.metricValue}>{registeredEvents.length}</Text>
                <Text style={styles.metricLabel}>Total Registered</Text>
              </View>
              <View style={styles.metricCard}>
                <MaterialCommunityIcons name="calendar-clock" size={32} color={COLORS.accent} />
                <Text style={styles.metricValue}>{upcomingEvents.length}</Text>
                <Text style={styles.metricLabel}>Upcoming</Text>
              </View>
              <View style={styles.metricCard}>
                <MaterialCommunityIcons name="calendar-check-outline" size={32} color={COLORS.success} />
                <Text style={styles.metricValue}>{pastEvents.length}</Text>
                <Text style={styles.metricLabel}>Completed</Text>
              </View>
              <View style={styles.metricCard}>
                <MaterialCommunityIcons name="chart-pie" size={32} color={COLORS.info} />
                <Text style={styles.metricValue}>{Object.keys(categoryStats).length}</Text>
                <Text style={styles.metricLabel}>Categories</Text>
              </View>
            </View>
          </View>

          {/* Category Breakdown */}
          {Object.keys(categoryStats).length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Category Breakdown</Text>
              {Object.entries(categoryStats)
                .sort(([, a], [, b]) => b - a)
                .map(([category, count]) => (
                  <View key={category} style={styles.categoryCard}>
                    <View style={styles.categoryHeader}>
                      <Text style={styles.categoryName}>{category}</Text>
                      <Text style={styles.categoryCount}>{count} events</Text>
                    </View>
                    <View style={styles.progressBar}>
                      <View 
                        style={[
                          styles.progressFill, 
                          { 
                            width: `${(count / registeredEvents.length) * 100}%`,
                            backgroundColor: COLORS.primary,
                          }
                        ]} 
                      />
                    </View>
                  </View>
                ))}
            </View>
          )}
        </>
      )}

      {/* Info Section */}
      <View style={styles.infoSection}>
        <MaterialCommunityIcons name="information" size={32} color={COLORS.info} />
        <Text style={styles.infoTitle}>Analytics</Text>
        <Text style={styles.infoText}>
          {user?.role === 'organizer' 
            ? "Track your event performance and engagement metrics"
            : "View your event participation statistics and activity"}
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
  section: {
    padding: SPACING.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: SPACING.md,
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.md,
  },
  metricCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.md,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.primary,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  metricLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
  performanceCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
  },
  performanceTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  performanceStats: {
    flexDirection: "row",
    gap: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  performanceStat: {
    alignItems: "center",
  },
  performanceStatValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  performanceStatLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: 4,
    overflow: "hidden",
    marginTop: SPACING.sm,
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
  },
  categoryCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
  },
  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  categoryCount: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "600",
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

