import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, useFocusEffect } from "expo-router";
import { useState, useEffect, useMemo, useCallback } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, ActivityIndicator, RefreshControl, Alert } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../../src/theme/theme";
import eventService from "@/services/eventService";
import { Event } from "@/types/event";
import { useAuth } from "@/hooks/useAuth";
import { useMyRegistrations } from "@/hooks/useEvents";

const { width } = Dimensions.get('window');

type SortOption = 'date' | 'popularity' | 'capacity' | 'alphabetical';
type DateFilter = 'all' | 'today' | 'thisWeek' | 'thisMonth';

export default function EventsScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { isRegisteredForEvent } = useMyRegistrations();
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [dateFilter, setDateFilter] = useState<DateFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("date");

  // Get unique categories from events
  const categories = useMemo(() => {
    const cats = ["All", ...Array.from(new Set(events.map(e => e.category)))];
    return cats.map(cat => ({
      name: cat,
      icon: cat === "All" ? "view-grid" : 
            cat === "Technology" ? "laptop" :
            cat === "Cultural" ? "palette" :
            cat === "Career" ? "briefcase" :
            cat === "Sports" ? "soccer" :
            cat === "Arts" ? "brush" : "calendar",
      count: cat === "All" ? events.length : events.filter(e => e.category === cat).length
    }));
  }, [events]);

  useEffect(() => {
    loadEvents();
  }, []);

  // Refresh events when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadEvents();
    }, [])
  );

  useEffect(() => {
    applyFilters();
  }, [events, searchQuery, selectedCategory, dateFilter, sortBy]);

  const loadEvents = async () => {
    try {
      setIsLoading(true);
      const loadedEvents = await eventService.getEvents();
      setEvents(loadedEvents);
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to load events");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadEvents();
    setIsRefreshing(false);
  };

  const applyFilters = () => {
    let filtered = [...events];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter(event => event.category === selectedCategory);
    }

    // Date filter
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekFromNow = new Date(today);
    weekFromNow.setDate(weekFromNow.getDate() + 7);
    const monthFromNow = new Date(today);
    monthFromNow.setMonth(monthFromNow.getMonth() + 1);

    if (dateFilter !== "all") {
      filtered = filtered.filter(event => {
        const eventDate = new Date(event.date);
        switch (dateFilter) {
          case "today":
            return eventDate.toDateString() === today.toDateString();
          case "thisWeek":
            return eventDate >= today && eventDate <= weekFromNow;
          case "thisMonth":
            return eventDate >= today && eventDate <= monthFromNow;
          default:
            return true;
        }
      });
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "date":
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case "popularity":
          return b.currentAttendees - a.currentAttendees;
        case "capacity":
          return (b.currentAttendees / b.maxCapacity) - (a.currentAttendees / a.maxCapacity);
        case "alphabetical":
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    setFilteredEvents(filtered);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getEventStatus = (event: Event) => {
    const isRegistered = isRegisteredForEvent(event.id);
    if (isRegistered) return { text: "Registered", color: COLORS.success };
    if (event.currentAttendees >= event.maxCapacity) return { text: "Full", color: COLORS.error };
    return { text: "Available", color: COLORS.info };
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

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading events...</Text>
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
        <Text style={styles.headerTitle}>Upcoming Events</Text>
        <Text style={styles.headerSubtitle}>Discover and register for campus events</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <MaterialCommunityIcons name="magnify" size={20} color={COLORS.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search events..."
            placeholderTextColor={COLORS.textLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")} style={styles.clearButton}>
              <MaterialCommunityIcons name="close-circle" size={20} color={COLORS.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filtersSection}>
        {/* Date Filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateFilters}>
          {[
            { label: "All", value: "all" as DateFilter },
            { label: "Today", value: "today" as DateFilter },
            { label: "This Week", value: "thisWeek" as DateFilter },
            { label: "This Month", value: "thisMonth" as DateFilter },
          ].map((filter) => (
            <TouchableOpacity
              key={filter.value}
              style={[
                styles.dateFilterChip,
                dateFilter === filter.value && styles.dateFilterChipActive
              ]}
              onPress={() => setDateFilter(filter.value)}
            >
              <Text style={[
                styles.dateFilterText,
                dateFilter === filter.value && styles.dateFilterTextActive
              ]}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Sort Options */}
        <View style={styles.sortSection}>
          <MaterialCommunityIcons name="sort" size={20} color={COLORS.textSecondary} />
          <Text style={styles.sortLabel}>Sort by:</Text>
          <TouchableOpacity
            style={styles.sortButton}
            onPress={() => {
              const options: SortOption[] = ["date", "popularity", "capacity", "alphabetical"];
              const currentIndex = options.indexOf(sortBy);
              setSortBy(options[(currentIndex + 1) % options.length]);
            }}
          >
            <Text style={styles.sortButtonText}>
              {sortBy === "date" ? "Date" :
               sortBy === "popularity" ? "Popularity" :
               sortBy === "capacity" ? "Capacity" : "A-Z"}
            </Text>
            <MaterialCommunityIcons name="chevron-down" size={16} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
          {categories.map((category, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.categoryCard,
                selectedCategory === category.name && styles.categoryCardActive
              ]}
              onPress={() => setSelectedCategory(category.name)}
            >
              <MaterialCommunityIcons 
                name={category.icon as any} 
                size={24} 
                color={selectedCategory === category.name ? "#fff" : COLORS.primary} 
              />
              <Text style={[
                styles.categoryName,
                selectedCategory === category.name && styles.categoryNameActive
              ]}>
                {category.name}
              </Text>
              <Text style={[
                styles.categoryCount,
                selectedCategory === category.name && styles.categoryCountActive
              ]}>
                {category.count}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Events List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Events {filteredEvents.length !== events.length && `(${filteredEvents.length} found)`}
        </Text>
        {filteredEvents.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="calendar-remove" size={64} color={COLORS.textLight} />
            <Text style={styles.emptyStateText}>No events found</Text>
            <Text style={styles.emptyStateSubtext}>Try adjusting your filters</Text>
          </View>
        ) : (
          <View style={styles.eventsList}>
            {filteredEvents.map((event) => {
              const status = getEventStatus(event);
              return (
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
                    <View style={[styles.statusBadge, { backgroundColor: status.color }]}>
                      <Text style={styles.statusText}>{status.text}</Text>
                    </View>
                  </View>
                  
                  <Text style={styles.eventDescription} numberOfLines={2}>
                    {event.description}
                  </Text>
                  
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
                          { width: `${Math.min((event.currentAttendees / event.maxCapacity) * 100, 100)}%` }
                        ]} 
                      />
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </View>

      {/* Quick Stats */}
      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="calendar" size={32} color={COLORS.primary} />
          <Text style={styles.statNumber}>{filteredEvents.length}</Text>
          <Text style={styles.statLabel}>Events</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="account-check" size={32} color={COLORS.success} />
          <Text style={styles.statNumber}>
            {filteredEvents.filter(e => isRegisteredForEvent(e.id)).length}
          </Text>
          <Text style={styles.statLabel}>Registered</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="ticket" size={32} color={COLORS.accent} />
          <Text style={styles.statNumber}>
            {filteredEvents.reduce((sum, e) => sum + e.currentAttendees, 0)}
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
  searchSection: {
    padding: SPACING.md,
    backgroundColor: COLORS.background,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    ...SHADOWS.sm,
  },
  searchIcon: {
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
    paddingVertical: SPACING.md,
  },
  clearButton: {
    padding: SPACING.xs,
  },
  filtersSection: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
  },
  dateFilters: {
    marginBottom: SPACING.md,
  },
  dateFilterChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.card,
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  dateFilterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  dateFilterText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "600",
  },
  dateFilterTextActive: {
    color: "#fff",
  },
  sortSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  sortLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
    marginRight: SPACING.xs,
  },
  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.backgroundSecondary,
  },
  sortButtonText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "600",
    marginRight: SPACING.xs,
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
    borderWidth: 2,
    borderColor: "transparent",
    ...SHADOWS.sm,
  },
  categoryCardActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.text,
    marginTop: SPACING.xs,
  },
  categoryNameActive: {
    color: "#fff",
  },
  categoryCount: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  categoryCountActive: {
    color: "#E5E7EB",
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
