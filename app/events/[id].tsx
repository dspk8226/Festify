import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState, useEffect } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../../src/theme/theme";
import eventService from "@/services/eventService";
import { Event } from "@/types/event";
import { useAuth } from "@/hooks/useAuth";
import { useMyRegistrations } from "@/hooks/useEvents";

export default function EventDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { user } = useAuth();
  const { isRegisteredForEvent, refetch: refetchRegistrations } = useMyRegistrations();
  const [event, setEvent] = useState<Event | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);

  const isRegistered = event ? isRegisteredForEvent(event.id.toString()) : false;

  useEffect(() => {
    loadEvent();
  }, [id]);

  const loadEvent = async () => {
    try {
      setIsLoading(true);
      const eventData = await eventService.getEvent(id as string);
      setEvent(eventData);
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to load event details");
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleRegister = async () => {
    if (!event) return;
    
    // Check if user is authenticated
    if (!user) {
      Alert.alert(
        "Login Required",
        "You need to be logged in to register for events. Please log in first.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Log In", onPress: () => router.push("/(auth)/login") }
        ]
      );
      return;
    }
    
    if (isRegistered) {
      Alert.alert("Already Registered", "You are already registered for this event.");
      return;
    }

    if (event.currentAttendees >= event.maxCapacity) {
      Alert.alert("Event Full", "This event has reached its maximum capacity.");
      return;
    }

    Alert.alert(
      "Register for Event",
      `Are you sure you want to register for "${event.title}"?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Register", 
          onPress: async () => {
            try {
              setIsRegistering(true);
              await eventService.registerForEvent(event.id.toString());
              // Reload event to get updated attendee count
              await loadEvent();
              // Refresh registrations to update the registered status
              await refetchRegistrations();
              Alert.alert(
                "Success!", 
                "You have been registered for this event. Redirecting to your QR pass...",
                [
                  {
                    text: "OK",
                    onPress: () => {
                      router.push(`/events/qrpass?eventId=${event.id}` as any);
                    }
                  }
                ]
              );
            } catch (error: any) {
              const errorMessage = error.message || "Could not register for event";
              if (errorMessage.includes("Unauthorized") || errorMessage.includes("401")) {
                Alert.alert(
                  "Authentication Required",
                  "Your session has expired or you're not logged in. Please log in again to register for events.",
                  [
                    { text: "OK", onPress: () => router.push("/(auth)/login") }
                  ]
                );
              } else {
                Alert.alert("Registration Failed", errorMessage);
              }
            } finally {
              setIsRegistering(false);
            }
          }
        }
      ]
    );
  };

  const handleGenerateQR = () => {
    if (!event) return;
    if (!isRegistered) {
      Alert.alert("Not Registered", "Please register for the event first to generate your QR pass.");
      return;
    }
    router.push(`/events/qrpass?eventId=${event.id}` as any);
  };

  const getRegistrationStatus = () => {
    if (!event) return { text: "Loading...", color: COLORS.textSecondary };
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
        <Text style={styles.loadingText}>Loading event details...</Text>
      </View>
    );
  }

  if (!event) {
    return (
      <View style={styles.errorContainer}>
        <MaterialCommunityIcons name="alert-circle" size={64} color={COLORS.error} />
        <Text style={styles.errorText}>Event not found</Text>
        <Text style={styles.errorSubtext}>The event you're looking for doesn't exist or has been removed.</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const status = getRegistrationStatus();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Event Header */}
      <View style={styles.header}>
        <View style={styles.eventImage}>
          <Text style={styles.eventEmoji}>{getCategoryEmoji(event.category)}</Text>
        </View>
        <Text style={styles.eventTitle}>{event.title}</Text>
        <Text style={styles.eventCategory}>{event.category}</Text>
        <View style={[styles.statusBadge, { backgroundColor: status.color }]}>
          <Text style={styles.statusText}>{status.text}</Text>
        </View>
      </View>

      {/* Event Details */}
      <View style={styles.section}>
        <View style={styles.detailRow}>
          <MaterialCommunityIcons name="calendar" size={20} color={COLORS.primary} />
          <Text style={styles.detailText}>{formatDate(event.date)}</Text>
        </View>
        <View style={styles.detailRow}>
          <MaterialCommunityIcons name="clock" size={20} color={COLORS.primary} />
          <Text style={styles.detailText}>{event.time}</Text>
        </View>
        <View style={styles.detailRow}>
          <MaterialCommunityIcons name="map-marker" size={20} color={COLORS.primary} />
          <Text style={styles.detailText}>{event.venue}</Text>
        </View>
        {event.address && (
          <View style={styles.detailRow}>
            <MaterialCommunityIcons name="map-marker-radius" size={20} color={COLORS.primary} />
            <Text style={styles.detailText}>{event.address}</Text>
          </View>
        )}
        <View style={styles.detailRow}>
          <MaterialCommunityIcons name="currency-usd" size={20} color={COLORS.primary} />
          <Text style={styles.detailText}>{event.price || "Free"}</Text>
        </View>
      </View>

      {/* Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About This Event</Text>
        <Text style={styles.description}>{event.longDescription || event.description}</Text>
      </View>

      {/* Speakers */}
      {event.speakers && event.speakers.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Speakers</Text>
          <View style={styles.speakersList}>
            {event.speakers.map((speaker, index) => (
              <View key={index} style={styles.speakerCard}>
                <Text style={styles.speakerEmoji}>{speaker.image || "👤"}</Text>
                <View style={styles.speakerInfo}>
                  <Text style={styles.speakerName}>{speaker.name}</Text>
                  <Text style={styles.speakerTitle}>{speaker.title}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Requirements */}
      {event.requirements && event.requirements.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What to Bring</Text>
          <View style={styles.requirementsList}>
            {event.requirements.map((requirement, index) => (
              <View key={index} style={styles.requirementItem}>
                <MaterialCommunityIcons name="check" size={16} color={COLORS.success} />
                <Text style={styles.requirementText}>{requirement}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Attendance Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Attendance</Text>
        <View style={styles.attendanceCard}>
          <View style={styles.attendanceInfo}>
            <Text style={styles.attendanceNumber}>{event.currentAttendees}</Text>
            <Text style={styles.attendanceLabel}>Registered</Text>
          </View>
          <View style={styles.attendanceInfo}>
            <Text style={styles.attendanceNumber}>{event.maxCapacity}</Text>
            <Text style={styles.attendanceLabel}>Capacity</Text>
          </View>
          <View style={styles.attendanceInfo}>
            <Text style={styles.attendanceNumber}>
              {Math.round((event.currentAttendees / event.maxCapacity) * 100)}%
            </Text>
            <Text style={styles.attendanceLabel}>Full</Text>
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
      </View>

      {/* Organizer Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Organizer</Text>
        <View style={styles.organizerCard}>
          <MaterialCommunityIcons name="account-group" size={24} color={COLORS.primary} />
          <View style={styles.organizerInfo}>
            <Text style={styles.organizerName}>{event.organizerName}</Text>
            {event.organizerContact && (
              <Text style={styles.organizerContact}>{event.organizerContact}</Text>
            )}
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionSection}>
        <TouchableOpacity 
          style={[
            styles.actionButton, 
            styles.registerButton,
            (event.currentAttendees >= event.maxCapacity || isRegistered) && styles.actionButtonDisabled
          ]} 
          onPress={handleRegister}
          disabled={event.currentAttendees >= event.maxCapacity || isRegistered || isRegistering}
        >
          {isRegistering ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <MaterialCommunityIcons name={isRegistered ? "check-circle" : "account-plus"} size={20} color="#fff" />
              <Text style={styles.actionButtonText}>
                {isRegistered ? "Registered" : "Register for Event"}
              </Text>
            </>
          )}
        </TouchableOpacity>

        {isRegistered && (
          <>
            <TouchableOpacity 
              style={[styles.actionButton, styles.qrButton]} 
              onPress={handleGenerateQR}
            >
              <MaterialCommunityIcons name="qrcode" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>View QR Pass</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.actionButton, styles.calendarButton]} 
              onPress={async () => {
                if (!event) return;
                try {
                  const hasPermission = await calendarService.requestPermissions();
                  if (!hasPermission) {
                    Alert.alert("Permission Required", "Please enable calendar access in settings");
                    return;
                  }
                  const eventId = await calendarService.addEventToCalendar(event);
                  if (eventId) {
                    Alert.alert("Success", "Event added to calendar!");
                  } else {
                    Alert.alert("Error", "Failed to add event to calendar");
                  }
                } catch (error: any) {
                  Alert.alert("Error", error.message || "Failed to add to calendar");
                }
              }}
            >
              <MaterialCommunityIcons name="calendar-plus" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Add to Calendar</Text>
            </TouchableOpacity>
          </>
        )}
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
    padding: SPACING.lg,
  },
  loadingText: {
    marginTop: SPACING.md,
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },
  errorText: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.error,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  errorSubtext: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: SPACING.lg,
  },
  backButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
    alignItems: "center",
  },
  eventImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md,
  },
  eventEmoji: {
    fontSize: 40,
  },
  eventTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: SPACING.xs,
    textAlign: "center",
  },
  eventCategory: {
    fontSize: 16,
    color: "#E5E7EB",
    marginBottom: SPACING.sm,
  },
  statusBadge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
  },
  statusText: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "bold",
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
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  detailText: {
    marginLeft: SPACING.sm,
    fontSize: 16,
    color: COLORS.text,
  },
  description: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 24,
  },
  speakersList: {
    gap: SPACING.sm,
  },
  speakerCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },
  speakerEmoji: {
    fontSize: 32,
    marginRight: SPACING.md,
  },
  speakerInfo: {
    flex: 1,
  },
  speakerName: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  speakerTitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  requirementsList: {
    gap: SPACING.sm,
  },
  requirementItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },
  requirementText: {
    marginLeft: SPACING.sm,
    fontSize: 14,
    color: COLORS.text,
  },
  attendanceCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  attendanceInfo: {
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  attendanceNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  attendanceLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
  },
  organizerCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },
  organizerInfo: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  organizerName: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  organizerContact: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  actionSection: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.sm,
    ...SHADOWS.md,
  },
  registerButton: {
    backgroundColor: COLORS.primary,
  },
  actionButtonDisabled: {
    opacity: 0.6,
  },
  qrButton: {
    backgroundColor: COLORS.accent,
  },
  calendarButton: {
    backgroundColor: COLORS.info,
  },
  actionButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
