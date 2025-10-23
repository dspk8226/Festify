import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../src/theme/theme";

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();

  const highlights = [
    { 
      title: "Digital Passes", 
      icon: "ticket-confirmation",
      description: "QR-based entry system",
      emoji: "🎫"
    },
    { 
      title: "Real-Time Updates", 
      icon: "bell-ring",
      description: "Never miss an event",
      emoji: "🔔"
    },
    { 
      title: "All Events in One App", 
      icon: "calendar-multiple",
      description: "Centralized event hub",
      emoji: "🗓️"
    },
    { 
      title: "Connect & Engage", 
      icon: "account-group",
      description: "Build campus community",
      emoji: "👥"
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Festify</Text>
        <Text style={styles.heroSubtitle}>All Your College Events. One Festify.</Text>
        <Text style={styles.heroDescription}>
          Bringing every college event to your fingertips with seamless digital passes and real-time updates.
        </Text>
        <View style={styles.heroButtons}>
          <TouchableOpacity style={styles.btnPrimary} onPress={() => router.push("/events")}>
            <Text style={styles.btnText}>Explore Events</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnSecondary}>
            <Text style={styles.btnTextSecondary}>Get Early Access</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Highlights Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Why Choose Festify?</Text>
        <View style={styles.highlights}>
          {highlights.map((highlight, idx) => (
            <View key={idx} style={styles.highlightCard}>
              <Text style={styles.emoji}>{highlight.emoji}</Text>
              <Text style={styles.highlightTitle}>{highlight.title}</Text>
              <Text style={styles.highlightDescription}>{highlight.description}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* CTA Section */}
      <View style={styles.ctaSection}>
        <Text style={styles.ctaTitle}>Join Festify</Text>
        <Text style={styles.ctaSubtitle}>
          Bringing Every College Event to Your Fingertips
        </Text>
        <TouchableOpacity style={styles.ctaButton}>
          <Text style={styles.ctaButtonText}>Get Started Today</Text>
        </TouchableOpacity>
      </View>

      {/* Navigation Hint */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Explore More</Text>
        <View style={styles.navigationHint}>
          <MaterialCommunityIcons name="menu" size={32} color={COLORS.primary} />
          <Text style={styles.hintTitle}>Use the Menu</Text>
          <Text style={styles.hintText}>
            Tap the menu button (☰) in the top-left corner to explore all features of Festify
          </Text>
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
    padding: SPACING.md, 
    margin: SPACING.md,
    borderRadius: BORDER_RADIUS.lg, 
    alignItems: "center",
    ...SHADOWS.lg,
  },
  heroTitle: { 
    fontSize: 32, 
    fontWeight: "bold", 
    color: "#fff", 
    marginBottom: SPACING.sm,
    textAlign: "center",
  },
  heroSubtitle: { 
    fontSize: 18, 
    color: "#fff", 
    marginBottom: SPACING.sm, 
    textAlign: "center",
    fontWeight: "600",
  },
  heroDescription: {
    fontSize: 16,
    color: "#E5E7EB",
    textAlign: "center",
    marginBottom: SPACING.lg,
    lineHeight: 24,
  },
  heroButtons: { 
    flexDirection: "row", 
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: SPACING.sm,
    paddingHorizontal: SPACING.sm,
  },
  btnPrimary: { 
    backgroundColor: COLORS.accent, 
    paddingHorizontal: SPACING.sm,
    paddingVertical: 0, 
    borderRadius: BORDER_RADIUS.md,
    flex: 1,
    minWidth: 140,
    maxWidth: 160,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    ...SHADOWS.md,
  },
  btnSecondary: { 
    borderColor: "#fff", 
    borderWidth: 2, 
    paddingHorizontal: SPACING.sm,
    paddingVertical: 0, 
    borderRadius: BORDER_RADIUS.md,
    flex: 1,
    minWidth: 140,
    maxWidth: 160,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  btnText: { 
    color: "#fff", 
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 18,
  },
  btnTextSecondary: { 
    color: "#fff", 
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 18,
  },
  section: {
    padding: SPACING.md,
  },
  sectionTitle: { 
    fontSize: 24, 
    fontWeight: "bold", 
    color: COLORS.primary, 
    marginBottom: SPACING.lg,
    textAlign: "center",
  },
  highlights: { 
    flexDirection: "row", 
    flexWrap: "wrap", 
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  highlightCard: {
    width: (width - SPACING.md * 3) / 2,
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.md,
  },
  emoji: {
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
    backgroundColor: COLORS.accent,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.lg,
  },
  ctaTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: SPACING.sm,
  },
  ctaSubtitle: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    marginBottom: SPACING.lg,
    opacity: 0.9,
  },
  ctaButton: {
    backgroundColor: "#fff",
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },
  ctaButtonText: {
    color: COLORS.accent,
    fontWeight: "bold",
    fontSize: 16,
  },
  navigationHint: {
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.md,
  },
  hintTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  hintText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
});
