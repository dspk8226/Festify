import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import QRCode from "react-native-qrcode-svg";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../../src/theme/theme";

export default function QRPassScreen() {
  const router = useRouter();
  const { eventId } = useLocalSearchParams();
  const [passData, setPassData] = useState(null);

  // Sample pass data (in a real app, this would come from an API)
  const generatePassData = (eventId: string) => {
    const eventData = {
      "1": {
        id: 1,
        title: "Tech Innovation Summit",
        date: "2024-02-15",
        time: "10:00 AM - 4:00 PM",
        venue: "Main Auditorium",
        category: "Technology",
      },
      "2": {
        id: 2,
        title: "Cultural Festival 2024",
        date: "2024-02-20",
        time: "2:00 PM - 8:00 PM",
        venue: "Central Plaza",
        category: "Cultural",
      },
    };

    const event = eventData[eventId as keyof typeof eventData];
    if (!event) return null;

    return {
      eventId: event.id,
      eventTitle: event.title,
      eventDate: event.date,
      eventTime: event.time,
      venue: event.venue,
      category: event.category,
      passId: `PASS-${eventId}-${Date.now()}`,
      studentName: "John Doe", // In real app, get from user profile
      studentId: "STU-2024-001",
      generatedAt: new Date().toISOString(),
      validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // Valid for 7 days
    };
  };

  useEffect(() => {
    const data = generatePassData(eventId as string);
    setPassData(data);
  }, [eventId]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out my QR pass for ${passData?.eventTitle}!`,
        title: "Festify QR Pass",
      });
    } catch (error) {
      Alert.alert("Error", "Unable to share QR pass");
    }
  };

  const handleSaveToWallet = () => {
    Alert.alert(
      "Save to Wallet",
      "This feature will be available in a future update. For now, you can screenshot this QR code.",
      [{ text: "OK" }]
    );
  };

  const handleValidatePass = () => {
    Alert.alert(
      "Pass Validation",
      "This QR code is valid and ready for event entry. Show this to event staff for verification.",
      [{ text: "OK" }]
    );
  };

  if (!passData) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Pass not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const qrData = JSON.stringify({
    passId: passData.passId,
    eventId: passData.eventId,
    studentId: passData.studentId,
    generatedAt: passData.generatedAt,
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your QR Pass</Text>
        <Text style={styles.headerSubtitle}>Show this at the event entrance</Text>
      </View>

      {/* Pass Card */}
      <View style={styles.passCard}>
        <View style={styles.passHeader}>
          <View style={styles.eventInfo}>
            <Text style={styles.eventTitle}>{passData.eventTitle}</Text>
            <Text style={styles.eventCategory}>{passData.category}</Text>
          </View>
          <View style={styles.passStatus}>
            <MaterialCommunityIcons name="check-circle" size={24} color={COLORS.success} />
            <Text style={styles.statusText}>Valid</Text>
          </View>
        </View>

        {/* QR Code */}
      <View style={styles.qrContainer}>
          <QRCode
            value={qrData}
            size={200}
            color={COLORS.primary}
            backgroundColor={COLORS.card}
          />
        </View>

        {/* Pass Details */}
        <View style={styles.passDetails}>
          <View style={styles.detailRow}>
            <MaterialCommunityIcons name="calendar" size={20} color={COLORS.primary} />
            <Text style={styles.detailText}>{formatDate(passData.eventDate)}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialCommunityIcons name="clock" size={20} color={COLORS.primary} />
            <Text style={styles.detailText}>{passData.eventTime}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialCommunityIcons name="map-marker" size={20} color={COLORS.primary} />
            <Text style={styles.detailText}>{passData.venue}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialCommunityIcons name="account" size={20} color={COLORS.primary} />
            <Text style={styles.detailText}>{passData.studentName}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialCommunityIcons name="card-account-details" size={20} color={COLORS.primary} />
            <Text style={styles.detailText}>{passData.studentId}</Text>
          </View>
        </View>

        {/* Pass ID */}
        <View style={styles.passIdContainer}>
          <Text style={styles.passIdLabel}>Pass ID</Text>
          <Text style={styles.passId}>{passData.passId}</Text>
        </View>
      </View>

      {/* Instructions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How to Use Your Pass</Text>
        <View style={styles.instructionsList}>
          <View style={styles.instructionItem}>
            <MaterialCommunityIcons name="qrcode" size={24} color={COLORS.primary} />
            <View style={styles.instructionContent}>
              <Text style={styles.instructionTitle}>Show QR Code</Text>
              <Text style={styles.instructionText}>Present this QR code to event staff at the entrance</Text>
            </View>
          </View>
          <View style={styles.instructionItem}>
            <MaterialCommunityIcons name="brightness-6" size={24} color={COLORS.primary} />
            <View style={styles.instructionContent}>
              <Text style={styles.instructionTitle}>Bright Screen</Text>
              <Text style={styles.instructionText}>Ensure your screen brightness is at maximum</Text>
            </View>
          </View>
          <View style={styles.instructionItem}>
            <MaterialCommunityIcons name="wifi" size={24} color={COLORS.primary} />
            <View style={styles.instructionContent}>
              <Text style={styles.instructionTitle}>No Internet Required</Text>
              <Text style={styles.instructionText}>This pass works offline - no internet needed</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Event Reminder */}
      <View style={styles.reminderCard}>
        <MaterialCommunityIcons name="bell" size={32} color={COLORS.accent} />
        <View style={styles.reminderContent}>
          <Text style={styles.reminderTitle}>Event Reminder</Text>
          <Text style={styles.reminderText}>
            Don't forget! Your event is on {formatDate(passData.eventDate)} at {passData.eventTime}
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionSection}>
        <TouchableOpacity style={styles.actionButton} onPress={handleValidatePass}>
          <MaterialCommunityIcons name="check-circle" size={20} color="#fff" />
          <Text style={styles.actionButtonText}>Validate Pass</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]} onPress={handleShare}>
          <MaterialCommunityIcons name="share" size={20} color={COLORS.primary} />
          <Text style={[styles.actionButtonText, styles.secondaryButtonText]}>Share Pass</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]} onPress={handleSaveToWallet}>
          <MaterialCommunityIcons name="wallet" size={20} color={COLORS.primary} />
          <Text style={[styles.actionButtonText, styles.secondaryButtonText]}>Save to Wallet</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          This pass is valid until {formatDate(passData.validUntil)}
        </Text>
        <Text style={styles.footerSubtext}>
          Keep this pass safe and don't share it with others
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
  passCard: {
    backgroundColor: COLORS.card,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.lg,
  },
  passHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  eventCategory: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "600",
  },
  passStatus: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusText: {
    marginLeft: SPACING.xs,
    fontSize: 14,
    color: COLORS.success,
    fontWeight: "600",
  },
  qrContainer: {
    alignItems: "center",
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.lg,
  },
  passDetails: {
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  detailText: {
    marginLeft: SPACING.sm,
    fontSize: 16,
    color: COLORS.text,
  },
  passIdContainer: {
    backgroundColor: COLORS.backgroundSecondary,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: "center",
  },
  passIdLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  passId: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "600",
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
  instructionsList: {
    gap: SPACING.md,
  },
  instructionItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },
  instructionContent: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  instructionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  instructionText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  reminderCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.accent,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  reminderContent: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: SPACING.xs,
  },
  reminderText: {
    fontSize: 14,
    color: "#fff",
    opacity: 0.9,
    lineHeight: 20,
  },
  actionSection: {
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.primary,
    ...SHADOWS.sm,
  },
  secondaryButton: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  actionButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: SPACING.sm,
  },
  secondaryButtonText: {
    color: COLORS.primary,
  },
  footer: {
    backgroundColor: COLORS.backgroundSecondary,
    padding: SPACING.lg,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "600",
    marginBottom: SPACING.xs,
  },
  footerSubtext: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
});