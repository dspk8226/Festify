import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../../src/theme/theme";

export default function EventDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [isRegistered, setIsRegistered] = useState(false);

  // Sample event data (in a real app, this would come from an API)
  const eventData = {
    1: {
      id: 1,
      title: "Tech Innovation Summit",
      category: "Technology",
      date: "2024-02-15",
      time: "10:00 AM - 4:00 PM",
      venue: "Main Auditorium",
      address: "123 University Ave, Campus",
      description: "Join us for a day of cutting-edge technology discussions, networking opportunities, and hands-on workshops. This summit brings together industry leaders, researchers, and students to explore the latest trends in technology.",
      longDescription: "The Tech Innovation Summit is our flagship event that showcases the latest advancements in technology. Featuring keynote speakers from leading tech companies, interactive workshops, and networking sessions, this event is perfect for students interested in technology careers.",
      speakers: [
        { name: "Dr. Sarah Chen", title: "CTO, TechCorp", image: "👩‍💼" },
        { name: "Alex Rodriguez", title: "Senior Engineer, Google", image: "👨‍💻" },
        { name: "Maria Garcia", title: "Product Manager, Microsoft", image: "👩‍💼" },
      ],
      requirements: ["Student ID", "Laptop (optional)", "Notebook"],
      maxCapacity: 200,
      currentAttendees: 150,
      price: "Free",
      organizer: "Computer Science Department",
      contact: "techsummit@university.edu",
    },
    2: {
      id: 2,
      title: "Cultural Festival 2024",
      category: "Cultural",
      date: "2024-02-20",
      time: "2:00 PM - 8:00 PM",
      venue: "Central Plaza",
      address: "Central Plaza, University Campus",
      description: "Experience diverse cultures through food, music, performances, and interactive activities. This festival celebrates the rich diversity of our campus community.",
      longDescription: "The Cultural Festival is a vibrant celebration of diversity and inclusion. Students from different cultural backgrounds come together to share their traditions, food, music, and art. This event promotes cultural understanding and community building.",
      speakers: [
        { name: "Cultural Club President", title: "Event Organizer", image: "🎭" },
        { name: "International Students", title: "Cultural Representatives", image: "🌍" },
      ],
      requirements: ["Comfortable clothing", "Appetite for great food"],
      maxCapacity: 500,
      currentAttendees: 320,
      price: "Free",
      organizer: "Cultural Affairs Office",
      contact: "cultural@university.edu",
    },
  };

  const event = eventData[id as keyof typeof eventData];

  if (!event) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Event not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleRegister = () => {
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
          onPress: () => {
            setIsRegistered(true);
            Alert.alert(
              "Success!", 
              "You have been registered for this event. Redirecting to your QR pass...",
              [
                {
                  text: "OK",
                  onPress: () => {
                    // Automatically navigate to QR pass
                    router.push(`/events/qrpass?eventId=${event.id}`);
                  }
                }
              ]
            );
          }
        }
      ]
    );
  };

  const handleGenerateQR = () => {
    if (!isRegistered) {
      Alert.alert("Not Registered", "Please register for the event first to generate your QR pass.");
      return;
    }
    router.push(`/events/qrpass?eventId=${event.id}`);
  };

  const getRegistrationStatus = () => {
    if (isRegistered) return { text: "Registered", color: COLORS.success };
    if (event.currentAttendees >= event.maxCapacity) return { text: "Full", color: COLORS.error };
    return { text: "Available", color: COLORS.info };
  };

  const status = getRegistrationStatus();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Event Header */}
      <View style={styles.header}>
        <View style={styles.eventImage}>
          <Text style={styles.eventEmoji}>
            {event.category === "Technology" ? "💻" : 
             event.category === "Cultural" ? "🎭" : "🎉"}
          </Text>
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
        <View style={styles.detailRow}>
          <MaterialCommunityIcons name="map-marker-radius" size={20} color={COLORS.primary} />
          <Text style={styles.detailText}>{event.address}</Text>
        </View>
        <View style={styles.detailRow}>
          <MaterialCommunityIcons name="currency-usd" size={20} color={COLORS.primary} />
          <Text style={styles.detailText}>{event.price}</Text>
        </View>
      </View>

      {/* Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About This Event</Text>
        <Text style={styles.description}>{event.longDescription}</Text>
      </View>

      {/* Speakers */}
      {event.speakers && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Speakers</Text>
          <View style={styles.speakersList}>
            {event.speakers.map((speaker, index) => (
              <View key={index} style={styles.speakerCard}>
                <Text style={styles.speakerEmoji}>{speaker.image}</Text>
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
                { width: `${(event.currentAttendees / event.maxCapacity) * 100}%` }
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
            <Text style={styles.organizerName}>{event.organizer}</Text>
            <Text style={styles.organizerContact}>{event.contact}</Text>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionSection}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.registerButton]} 
          onPress={handleRegister}
          disabled={event.currentAttendees >= event.maxCapacity}
        >
          <MaterialCommunityIcons name="account-plus" size={20} color="#fff" />
          <Text style={styles.actionButtonText}>
            {isRegistered ? "Registered" : "Register for Event"}
          </Text>
        </TouchableOpacity>

        {isRegistered && (
          <TouchableOpacity 
            style={[styles.actionButton, styles.qrButton]} 
            onPress={handleGenerateQR}
          >
            <MaterialCommunityIcons name="qrcode" size={20} color="#fff" />
            <Text style={styles.actionButtonText}>Generate QR Pass</Text>
          </TouchableOpacity>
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
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },
  errorText: {
    fontSize: 18,
    color: COLORS.error,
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
    ...SHADOWS.md,
  },
  registerButton: {
    backgroundColor: COLORS.primary,
  },
  qrButton: {
    backgroundColor: COLORS.accent,
  },
  actionButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: SPACING.sm,
  },
});