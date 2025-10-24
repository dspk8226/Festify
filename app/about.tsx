import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../src/theme/theme";

const { width } = Dimensions.get('window');

export default function AboutScreen() {
  const designThinkingStages = [
    {
      stage: "Empathize",
      icon: "heart",
      description: "Understanding student pain points and missed events due to scattered information",
      emoji: "💭"
    },
    {
      stage: "Define",
      icon: "target",
      description: "Identifying the need for centralized event management and digital solutions",
      emoji: "🔍"
    },
    {
      stage: "Ideate",
      icon: "lightbulb",
      description: "Brainstorming digital passes, real-time updates, and unified platform",
      emoji: "💡"
    },
    {
      stage: "Prototype",
      icon: "cog",
      description: "Building QR-based entry system and event management features",
      emoji: "🧩"
    },
    {
      stage: "Test",
      icon: "check-circle",
      description: "Validating with students and organizers for seamless experience",
      emoji: "✅"
    },
  ];

  const painPoints = [
    { point: "Scattered event information across multiple platforms", icon: "alert-circle" },
    { point: "Missed events due to lack of centralized notifications", icon: "bell-off" },
    { point: "Paper-based passes causing environmental waste", icon: "file-document" },
    { point: "No real-time updates on event changes", icon: "update" },
  ];

  const outcomes = [
    { outcome: "Seamless event discovery and registration", icon: "check-circle" },
    { outcome: "Eco-friendly digital passes", icon: "leaf" },
    { outcome: "Real-time notifications and updates", icon: "bell" },
    { outcome: "Stronger campus community engagement", icon: "account-group" },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Why We Created Festify</Text>
        <Text style={styles.heroSubtitle}>
          This app is developed as a prototype for our Design Thinking project and is built focused on campus events at VNR Vignana Jyothi Institute of Engineering & Technology, Hyderabad, Telangana.
        </Text>
      </View>

      {/* Design Thinking Process */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Design Thinking Journey</Text>
        <View style={styles.timeline}>
          {designThinkingStages.map((stage, index) => (
            <View key={index} style={styles.timelineItem}>
              <View style={styles.timelineIcon}>
                <Text style={styles.timelineEmoji}>{stage.emoji}</Text>
              </View>
              <View style={styles.timelineContent}>
                <Text style={styles.timelineStage}>{stage.stage}</Text>
                <Text style={styles.timelineDescription}>{stage.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Student Pain Points */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Student Pain Points We Addressed</Text>
        <View style={styles.painPoints}>
          {painPoints.map((point, index) => (
            <View key={index} style={styles.painPointCard}>
              <MaterialCommunityIcons name={point.icon as any} size={24} color={COLORS.error} />
              <Text style={styles.painPointText}>{point.point}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* User Needs */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>User Needs We Fulfill</Text>
        <View style={styles.needsCard}>
          <View style={styles.needItem}>
            <MaterialCommunityIcons name="calendar-check" size={32} color={COLORS.primary} />
            <Text style={styles.needTitle}>Easy Access</Text>
            <Text style={styles.needDescription}>All events in one centralized platform</Text>
          </View>
          <View style={styles.needItem}>
            <MaterialCommunityIcons name="qrcode" size={32} color={COLORS.accent} />
            <Text style={styles.needTitle}>Digital Passes</Text>
            <Text style={styles.needDescription}>QR-based entry system for convenience</Text>
          </View>
          <View style={styles.needItem}>
            <MaterialCommunityIcons name="bell-ring" size={32} color={COLORS.info} />
            <Text style={styles.needTitle}>Live Notifications</Text>
            <Text style={styles.needDescription}>Real-time updates and reminders</Text>
          </View>
        </View>
      </View>

      {/* Outcomes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>The Outcomes</Text>
        <View style={styles.outcomes}>
          {outcomes.map((outcome, index) => (
            <View key={index} style={styles.outcomeCard}>
              <MaterialCommunityIcons name={outcome.icon as any} size={24} color={COLORS.success} />
              <Text style={styles.outcomeText}>{outcome.outcome}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Mission Statement */}
      <View style={styles.missionCard}>
        <Text style={styles.missionTitle}>Our Mission</Text>
        <Text style={styles.missionText}>
          To create a seamless, eco-friendly, and engaging platform that brings every campus event to students' fingertips at VNR Vignana Jyothi Institute of Engineering & Technology, 
          fostering stronger campus communities through technology.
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
  hero: {
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
    margin: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.lg,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: SPACING.sm,
    textAlign: "center",
  },
  heroSubtitle: {
    fontSize: 16,
    color: "#E5E7EB",
    textAlign: "center",
    lineHeight: 24,
  },
  section: {
    padding: SPACING.md,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: SPACING.lg,
    textAlign: "center",
  },
  timeline: {
    gap: SPACING.md,
  },
  timelineItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },
  timelineIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.accent,
    alignItems: "center",
    justifyContent: "center",
    marginRight: SPACING.md,
  },
  timelineEmoji: {
    fontSize: 24,
  },
  timelineContent: {
    flex: 1,
  },
  timelineStage: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  timelineDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  painPoints: {
    gap: SPACING.sm,
  },
  painPointCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },
  painPointText: {
    marginLeft: SPACING.md,
    fontSize: 14,
    color: COLORS.text,
    flex: 1,
  },
  needsCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  needItem: {
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  needTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  needDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
  outcomes: {
    gap: SPACING.sm,
  },
  outcomeCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },
  outcomeText: {
    marginLeft: SPACING.md,
    fontSize: 14,
    color: COLORS.text,
    flex: 1,
  },
  missionCard: {
    backgroundColor: COLORS.accent,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.lg,
  },
  missionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: SPACING.md,
  },
  missionText: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    lineHeight: 24,
    opacity: 0.9,
  },
});