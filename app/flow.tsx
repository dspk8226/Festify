import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../src/theme/theme";

const { width } = Dimensions.get('window');

export default function FlowScreen() {
  const flowSteps = [
    {
      step: 1,
      title: "Discover Events",
      description: "Browse through categorized events on your home screen",
      icon: "home",
      color: COLORS.primary,
      emoji: "🏠"
    },
    {
      step: 2,
      title: "View Event Details",
      description: "Tap on any event to see full details, venue, and timing",
      icon: "information",
      color: COLORS.info,
      emoji: "📋"
    },
    {
      step: 3,
      title: "Register & Get QR Pass",
      description: "Register for events and receive your digital QR pass instantly",
      icon: "qrcode",
      color: COLORS.accent,
      emoji: "🎫"
    },
    {
      step: 4,
      title: "Receive Notifications",
      description: "Get real-time updates about event changes and reminders",
      icon: "bell",
      color: COLORS.warning,
      emoji: "🔔"
    },
    {
      step: 5,
      title: "Attend Events",
      description: "Show your QR pass at the venue for seamless entry",
      icon: "check-circle",
      color: COLORS.success,
      emoji: "✅"
    },
    {
      step: 6,
      title: "Track Participation",
      description: "View your event history and engagement in your profile",
      icon: "chart-line",
      color: COLORS.primary,
      emoji: "📊"
    },
  ];

  const userTypes = [
    {
      type: "Students",
      description: "Discover, register, and attend events with digital passes",
      icon: "account",
      color: COLORS.primary,
      features: ["Event Discovery", "QR Pass Generation", "Real-time Notifications", "Event History"]
    },
    {
      type: "Organizers",
      description: "Create and manage events with comprehensive analytics",
      icon: "account-supervisor",
      color: COLORS.accent,
      features: ["Event Creation", "Participant Tracking", "Analytics Dashboard", "QR Code Management"]
    },
    {
      type: "Administrators",
      description: "Monitor campus engagement and event success metrics",
      icon: "shield-account",
      color: COLORS.info,
      features: ["Campus Overview", "Engagement Analytics", "Event Approval", "System Management"]
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>How Festify Works</Text>
        <Text style={styles.heroSubtitle}>
          A simple, intuitive flow that connects students, organizers, and administrators in one seamless ecosystem.
        </Text>
      </View>

      {/* Main Flow Steps */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>The Festify Experience</Text>
        <View style={styles.flowContainer}>
          {flowSteps.map((step, index) => (
            <View key={index} style={styles.flowStep}>
              <View style={[styles.stepIcon, { backgroundColor: step.color }]}>
                <Text style={styles.stepEmoji}>{step.emoji}</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepNumber}>Step {step.step}</Text>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDescription}>{step.description}</Text>
              </View>
              {index < flowSteps.length - 1 && (
                <View style={styles.arrow}>
                  <MaterialCommunityIcons name="arrow-down" size={24} color={COLORS.textSecondary} />
                </View>
              )}
            </View>
          ))}
        </View>
      </View>

      {/* User Types */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>For Different Users</Text>
        <View style={styles.userTypes}>
          {userTypes.map((user, index) => (
            <View key={index} style={styles.userCard}>
              <View style={[styles.userIcon, { backgroundColor: user.color }]}>
                <MaterialCommunityIcons name={user.icon as any} size={32} color="#fff" />
              </View>
              <Text style={styles.userType}>{user.type}</Text>
              <Text style={styles.userDescription}>{user.description}</Text>
              <View style={styles.featuresList}>
                {user.features.map((feature, featureIndex) => (
                  <View key={featureIndex} style={styles.featureItem}>
                    <MaterialCommunityIcons name="check" size={16} color={COLORS.success} />
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Process Flow Diagram */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Complete Process Flow</Text>
        <View style={styles.processFlow}>
          <View style={styles.processStep}>
            <Text style={styles.processEmoji}>👤</Text>
            <Text style={styles.processText}>User</Text>
          </View>
          <MaterialCommunityIcons name="arrow-right" size={24} color={COLORS.accent} />
          <View style={styles.processStep}>
            <Text style={styles.processEmoji}>🏠</Text>
            <Text style={styles.processText}>Home</Text>
          </View>
          <MaterialCommunityIcons name="arrow-right" size={24} color={COLORS.accent} />
          <View style={styles.processStep}>
            <Text style={styles.processEmoji}>📅</Text>
            <Text style={styles.processText}>Events</Text>
          </View>
          <MaterialCommunityIcons name="arrow-right" size={24} color={COLORS.accent} />
          <View style={styles.processStep}>
            <Text style={styles.processEmoji}>📋</Text>
            <Text style={styles.processText}>Details</Text>
          </View>
          <MaterialCommunityIcons name="arrow-right" size={24} color={COLORS.accent} />
          <View style={styles.processStep}>
            <Text style={styles.processEmoji}>🎫</Text>
            <Text style={styles.processText}>QR Pass</Text>
          </View>
          <MaterialCommunityIcons name="arrow-right" size={24} color={COLORS.accent} />
          <View style={styles.processStep}>
            <Text style={styles.processEmoji}>🔔</Text>
            <Text style={styles.processText}>Notifications</Text>
          </View>
          <MaterialCommunityIcons name="arrow-right" size={24} color={COLORS.accent} />
          <View style={styles.processStep}>
            <Text style={styles.processEmoji}>📊</Text>
            <Text style={styles.processText}>Dashboard</Text>
          </View>
        </View>
      </View>

      {/* Benefits Summary */}
      <View style={styles.benefitsCard}>
        <Text style={styles.benefitsTitle}>Why This Flow Works</Text>
        <View style={styles.benefitsList}>
          <View style={styles.benefitItem}>
            <MaterialCommunityIcons name="lightning-bolt" size={24} color={COLORS.accent} />
            <Text style={styles.benefitText}>Lightning-fast registration process</Text>
          </View>
          <View style={styles.benefitItem}>
            <MaterialCommunityIcons name="shield-check" size={24} color={COLORS.success} />
            <Text style={styles.benefitText}>Secure QR-based entry system</Text>
          </View>
          <View style={styles.benefitItem}>
            <MaterialCommunityIcons name="leaf" size={24} color={COLORS.success} />
            <Text style={styles.benefitText}>Eco-friendly digital passes</Text>
          </View>
          <View style={styles.benefitItem}>
            <MaterialCommunityIcons name="chart-line" size={24} color={COLORS.info} />
            <Text style={styles.benefitText}>Comprehensive analytics and tracking</Text>
          </View>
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
  flowContainer: {
    gap: SPACING.md,
  },
  flowStep: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },
  stepIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginRight: SPACING.md,
  },
  stepEmoji: {
    fontSize: 28,
  },
  stepContent: {
    flex: 1,
  },
  stepNumber: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: "600",
    marginBottom: SPACING.xs,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  stepDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  arrow: {
    alignItems: "center",
    marginVertical: SPACING.sm,
  },
  userTypes: {
    gap: SPACING.md,
  },
  userCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.md,
  },
  userIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md,
  },
  userType: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  userDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: SPACING.md,
    lineHeight: 20,
  },
  featuresList: {
    width: "100%",
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.xs,
  },
  featureText: {
    marginLeft: SPACING.sm,
    fontSize: 14,
    color: COLORS.text,
  },
  processFlow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  processStep: {
    alignItems: "center",
    marginHorizontal: SPACING.xs,
    marginVertical: SPACING.sm,
  },
  processEmoji: {
    fontSize: 24,
    marginBottom: SPACING.xs,
  },
  processText: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: "600",
  },
  benefitsCard: {
    backgroundColor: COLORS.accent,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.lg,
  },
  benefitsTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: SPACING.lg,
    textAlign: "center",
  },
  benefitsList: {
    gap: SPACING.md,
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  benefitText: {
    marginLeft: SPACING.md,
    fontSize: 16,
    color: "#fff",
    flex: 1,
  },
});