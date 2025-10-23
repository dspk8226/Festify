import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../../src/theme/theme";

const { width } = Dimensions.get('window');

export default function EventsScreen() {
  const router = useRouter();

  // Sample event data
  const events = [
    {
      id: 1,
      title: "Tech Innovation Summit",
      category: "Technology",
      date: "2024-02-15",
      time: "10:00 AM",
      venue: "Main Auditorium",
      description: "Join us for a day of cutting-edge technology discussions and networking.",
      image: "💻",
      registered: false,
      maxCapacity: 200,
      currentAttendees: 150,
    },
    {
      id: 2,
      title: "Cultural Festival 2024",
      category: "Cultural",
      date: "2024-02-20",
      time: "2:00 PM",
      venue: "Central Plaza",
      description: "Experience diverse cultures through food, music, and performances.",
      image: "🎭",
      registered: true,
      maxCapacity: 500,
      currentAttendees: 320,
    },
    {
      id: 3,
      title: "Career Fair",
      category: "Career",
      date: "2024-02-25",
      time: "9:00 AM",
      venue: "Student Center",
      description: "Connect with top companies and explore career opportunities.",
      image: "💼",
      registered: false,
      maxCapacity: 300,
      currentAttendees: 180,
    },
    {
      id: 4,
      title: "Sports Tournament",
      category: "Sports",
      date: "2024-03-01",
      time: "8:00 AM",
      venue: "Sports Complex",
      description: "Annual inter-college sports tournament with multiple events.",
      image: "⚽",
      registered: true,
      maxCapacity: 100,
      currentAttendees: 85,
    },
    {
      id: 5,
      title: "Art Exhibition",
      category: "Arts",
      date: "2024-03-05",
      time: "6:00 PM",
      venue: "Art Gallery",
      description: "Showcase of student artwork and creative expressions.",
      image: "🎨",
      registered: false,
      maxCapacity: 150,
      currentAttendees: 90,
    },
  ];

  const categories = [
    { name: "All", icon: "view-grid", count: events.length },
    { name: "Technology", icon: "laptop", count: 1 },
    { name: "Cultural", icon: "palette", count: 1 },
    { name: "Career", icon: "briefcase", count: 1 },
    { name: "Sports", icon: "soccer", count: 1 },
    { name: "Arts", icon: "brush", count: 1 },
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getEventStatus = (event: any) => {
    if (event.registered) return { text: "Registered", color: COLORS.success };
    if (event.currentAttendees >= event.maxCapacity) return { text: "Full", color: COLORS.error };
    return { text: "Available", color: COLORS.info };
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Upcoming Events</Text>
        <Text style={styles.headerSubtitle}>Discover and register for campus events</Text>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
          {categories.map((category, index) => (
            <TouchableOpacity key={index} style={styles.categoryCard}>
              <MaterialCommunityIcons name={category.icon as any} size={24} color={COLORS.primary} />
              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={styles.categoryCount}>{category.count}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Events List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Events</Text>
        <View style={styles.eventsList}>
          {events.map((event) => {
            const status = getEventStatus(event);
            return (
              <TouchableOpacity
                key={event.id}
                style={styles.eventCard}
                onPress={() => router.push(`/events/${event.id}`)}
              >
                <View style={styles.eventHeader}>
                  <View style={styles.eventImage}>
                    <Text style={styles.eventEmoji}>{event.image}</Text>
                  </View>
                  <View style={styles.eventInfo}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <Text style={styles.eventCategory}>{event.category}</Text>
                    <Text style={styles.eventDate}>{formatDate(event.date)} • {event.time}</Text>
                    <Text style={styles.eventVenue}>{event.venue}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: status.color }]}>
                    <Text style={styles.statusText}>{status.text}</Text>
                  </View>
                </View>
                
                <Text style={styles.eventDescription}>{event.description}</Text>
                
                <View style={styles.eventFooter}>
                  <View style={styles.attendanceInfo}>
                    <MaterialCommunityIcons name="account-group" size={16} color={COLORS.textSecondary} />
                    <Text style={styles.attendanceText}>
                      {event.currentAttendees}/{event.maxCapacity} attendees
                    </Text>
                  </View>
                  <View style={styles.progressBar}>
                    <View 
                      style={[
                        styles.progressFill, 
                        { width: `${(event.currentAttendees / event.maxCapacity) * 100}%` }
                      ]} 
                    />
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="calendar" size={32} color={COLORS.primary} />
          <Text style={styles.statNumber}>{events.length}</Text>
          <Text style={styles.statLabel}>Upcoming Events</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="account-check" size={32} color={COLORS.success} />
          <Text style={styles.statNumber}>
            {events.filter(e => e.registered).length}
          </Text>
          <Text style={styles.statLabel}>Registered</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="ticket" size={32} color={COLORS.accent} />
          <Text style={styles.statNumber}>
            {events.reduce((sum, e) => sum + e.currentAttendees, 0)}
          </Text>
          <Text style={styles.statLabel}>Total Attendees</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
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
  categoriesContainer: {
    marginBottom: SPACING.sm,
  },
  categoryCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    marginRight: SPACING.sm,
    minWidth: 80,
    ...SHADOWS.sm,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.text,
    marginTop: SPACING.xs,
  },
  categoryCount: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 2,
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
  eventHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: SPACING.sm,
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
  statusBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  statusText: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "600",
  },
  eventDescription: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 20,
    marginBottom: SPACING.md,
  },
  eventFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  attendanceInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  attendanceText: {
    marginLeft: SPACING.xs,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  progressBar: {
    width: 80,
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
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
});