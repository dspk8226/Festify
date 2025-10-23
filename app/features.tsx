import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../src/theme/theme";

const { width } = Dimensions.get('window');

export default function FeaturesScreen() {
  const mainFeatures = [
    {
      title: "Event Listings",
      description: "Categorized events with detailed information, venue, and timing",
      icon: "calendar-multiple",
      color: COLORS.primary,
      emoji: "📅",
      features: ["Categorized Events", "Search & Filter", "Event Details", "Venue Information"]
    },
    {
      title: "QR Code Pass Generation",
      description: "Instant digital passes for seamless event entry",
      icon: "qrcode",
      color: COLORS.accent,
      emoji: "🎫",
      features: ["Instant Generation", "Secure Entry", "Digital Storage", "Offline Access"]
    },
    {
      title: "Push Notifications",
      description: "Real-time updates about events, changes, and reminders",
      icon: "bell-ring",
      color: COLORS.warning,
      emoji: "🔔",
      features: ["Event Reminders", "Change Notifications", "Registration Updates", "Custom Alerts"]
    },
    {
      title: "Student Dashboard",
      description: "Personal dashboard to track events and participation history",
      icon: "account-circle",
      color: COLORS.info,
      emoji: "👤",
      features: ["My Events", "Participation History", "Achievements", "Preferences"]
    },
    {
      title: "Organizer Dashboard",
      description: "Comprehensive tools for event creation and management",
      icon: "account-supervisor",
      color: COLORS.success,
      emoji: "👥",
      features: ["Event Creation", "Participant Tracking", "Analytics", "QR Management"]
    },
    {
      title: "Participation History",
      description: "Track engagement and build your campus event portfolio",
      icon: "chart-line",
      color: COLORS.primary,
      emoji: "📊",
      features: ["Event History", "Engagement Metrics", "Achievement Badges", "Social Sharing"]
    },
  ];

  const technicalFeatures = [
    {
      title: "Real-time Sync",
      description: "Instant updates across all devices",
      icon: "sync"
    },
    {
      title: "Offline Access",
      description: "View passes without internet connection",
      icon: "wifi-off"
    },
    {
      title: "Secure Authentication",
      description: "Safe and encrypted user data",
      icon: "shield-check"
    },
    {
      title: "Cross-platform",
      description: "Works on iOS and Android",
      icon: "cellphone"
    },
  ];

  const benefits = [
    {
      title: "For Students",
      icon: "account",
      color: COLORS.primary,
      points: [
        "Never miss an event with real-time notifications",
        "Easy registration with instant QR passes",
        "Track your participation and achievements",
        "Connect with campus community"
      ]
    },
    {
      title: "For Organizers",
      icon: "account-supervisor",
      color: COLORS.accent,
      points: [
        "Streamlined event management tools",
        "Real-time participant tracking",
        "Comprehensive analytics dashboard",
        "Digital pass management system"
      ]
    },
    {
      title: "For Administrators",
      icon: "shield-account",
      color: COLORS.info,
      points: [
        "Campus-wide engagement insights",
        "Event approval and oversight",
        "System performance monitoring",
        "Data-driven decision making"
      ]
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Festify Features</Text>
        <Text style={styles.heroSubtitle}>
          Comprehensive event management tools designed for modern campus life.
        </Text>
      </View>

      {/* Main Features Grid */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Core Features</Text>
        <View style={styles.featuresGrid}>
          {mainFeatures.map((feature, index) => (
            <View key={index} style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: feature.color }]}>
                <Text style={styles.featureEmoji}>{feature.emoji}</Text>
              </View>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
              <View style={styles.featureList}>
                {feature.features.map((item, itemIndex) => (
                  <View key={itemIndex} style={styles.featureItem}>
                    <MaterialCommunityIcons name="check" size={14} color={COLORS.success} />
                    <Text style={styles.featureItemText}>{item}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Technical Features */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Technical Capabilities</Text>
        <View style={styles.technicalGrid}>
          {technicalFeatures.map((feature, index) => (
            <View key={index} style={styles.technicalCard}>
              <MaterialCommunityIcons name={feature.icon as any} size={32} color={COLORS.primary} />
              <Text style={styles.technicalTitle}>{feature.title}</Text>
              <Text style={styles.technicalDescription}>{feature.description}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Benefits by User Type */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Benefits for Everyone</Text>
        <View style={styles.benefitsContainer}>
          {benefits.map((benefit, index) => (
            <View key={index} style={styles.benefitCard}>
              <View style={[styles.benefitIcon, { backgroundColor: benefit.color }]}>
                <MaterialCommunityIcons name={benefit.icon as any} size={32} color="#fff" />
              </View>
              <Text style={styles.benefitTitle}>{benefit.title}</Text>
              <View style={styles.benefitPoints}>
                {benefit.points.map((point, pointIndex) => (
                  <View key={pointIndex} style={styles.benefitPoint}>
                    <MaterialCommunityIcons name="check-circle" size={16} color={COLORS.success} />
                    <Text style={styles.benefitPointText}>{point}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Feature Highlights */}
      <View style={styles.highlightsSection}>
        <Text style={styles.highlightsTitle}>Why Festify Stands Out</Text>
        <View style={styles.highlightsGrid}>
          <View style={styles.highlightCard}>
            <Text style={styles.highlightEmoji}>⚡</Text>
            <Text style={styles.highlightTitle}>Lightning Fast</Text>
            <Text style={styles.highlightDescription}>Instant registration and QR generation</Text>
          </View>
          <View style={styles.highlightCard}>
            <Text style={styles.highlightEmoji}>🌱</Text>
            <Text style={styles.highlightTitle}>Eco-Friendly</Text>
            <Text style={styles.highlightDescription}>Digital passes reduce paper waste</Text>
          </View>
          <View style={styles.highlightCard}>
            <Text style={styles.highlightEmoji}>🔒</Text>
            <Text style={styles.highlightTitle}>Secure</Text>
            <Text style={styles.highlightDescription}>Encrypted data and secure authentication</Text>
          </View>
          <View style={styles.highlightCard}>
            <Text style={styles.highlightEmoji}>📱</Text>
            <Text style={styles.highlightTitle}>Mobile First</Text>
            <Text style={styles.highlightDescription}>Optimized for mobile experience</Text>
          </View>
        </View>
      </View>

      {/* CTA Section */}
      <View style={styles.ctaSection}>
        <Text style={styles.ctaTitle}>Ready to Experience Festify?</Text>
        <Text style={styles.ctaSubtitle}>
          Join thousands of students already using Festify for their campus events.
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
  featuresGrid: {
    gap: SPACING.md,
  },
  featureCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  featureIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md,
  },
  featureEmoji: {
    fontSize: 28,
  },
  featureTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  featureDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
    lineHeight: 20,
  },
  featureList: {
    gap: SPACING.xs,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  featureItemText: {
    marginLeft: SPACING.sm,
    fontSize: 14,
    color: COLORS.text,
  },
  technicalGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  technicalCard: {
    width: (width - SPACING.md * 3) / 2,
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: "center",
    ...SHADOWS.sm,
  },
  technicalTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
    textAlign: "center",
  },
  technicalDescription: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 16,
  },
  benefitsContainer: {
    gap: SPACING.md,
  },
  benefitCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  benefitIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md,
  },
  benefitTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  benefitPoints: {
    gap: SPACING.sm,
  },
  benefitPoint: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  benefitPointText: {
    marginLeft: SPACING.sm,
    fontSize: 14,
    color: COLORS.text,
    flex: 1,
    lineHeight: 20,
  },
  highlightsSection: {
    backgroundColor: COLORS.accent,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.lg,
  },
  highlightsTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: SPACING.lg,
    textAlign: "center",
  },
  highlightsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  highlightCard: {
    width: (width - SPACING.md * 4) / 2,
    backgroundColor: "#fff",
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: "center",
    ...SHADOWS.sm,
  },
  highlightEmoji: {
    fontSize: 32,
    marginBottom: SPACING.sm,
  },
  highlightTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.xs,
    textAlign: "center",
  },
  highlightDescription: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 16,
  },
  ctaSection: {
    backgroundColor: COLORS.primary,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.lg,
  },
  ctaTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: SPACING.sm,
    textAlign: "center",
  },
  ctaSubtitle: {
    fontSize: 16,
    color: "#E5E7EB",
    textAlign: "center",
    lineHeight: 24,
  },
});