import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../src/theme/theme";
import { useAuth } from "@/hooks/useAuth";

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();


  // Student features
  const studentFeatures = [
    {
      title: "My Dashboard",
      icon: "view-dashboard",
      route: "/dashboard",
      color: COLORS.primary,
      emoji: "📊",
      description: "View your events and passes"
    },
    {
      title: "Browse Events",
      icon: "calendar",
      route: "/events",
      color: COLORS.accent,
      emoji: "📅",
      description: "Discover campus events"
    },
    {
      title: "My QR Passes",
      icon: "qrcode",
      route: "/qr-passes",
      color: COLORS.info,
      emoji: "🎫",
      description: "All your event passes"
    },
    {
      title: "My Profile",
      icon: "account",
      route: "/profile",
      color: COLORS.success,
      emoji: "👤",
      description: "Manage your profile"
    },
    {
      title: "Analytics",
      icon: "chart-line",
      route: "/analytics",
      color: COLORS.warning,
      emoji: "📈",
      description: "View your statistics"
    },
  ];

  // Organizer features
  const organizerFeatures = [
    {
      title: "Organizer Dashboard",
      icon: "view-dashboard",
      route: "/organizer/dashboard",
      color: COLORS.primary,
      emoji: "📊",
      description: "Manage your events"
    },
    {
      title: "Create Event",
      icon: "plus-circle",
      route: "/organizer/create-event",
      color: COLORS.accent,
      emoji: "➕",
      description: "Create a new event"
    },
    {
      title: "Scan QR Pass",
      icon: "qrcode-scan",
      route: "/organizer/scanner",
      color: COLORS.info,
      emoji: "📷",
      description: "Scan and validate passes"
    },
    {
      title: "Browse Events",
      icon: "calendar",
      route: "/events",
      color: COLORS.success,
      emoji: "📅",
      description: "View all events"
    },
    {
      title: "Analytics",
      icon: "chart-line",
      route: "/analytics",
      color: COLORS.warning,
      emoji: "📈",
      description: "Event performance metrics"
    },
    {
      title: "My Profile",
      icon: "account",
      route: "/profile",
      color: COLORS.error,
      emoji: "👤",
      description: "Manage your profile"
    },
  ];

  const features = user?.role === 'organizer' || user?.role === 'admin' 
    ? organizerFeatures 
    : studentFeatures;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Festify</Text>
        <Text style={styles.heroSubtitle}>All Your Campus Events. One Festify.</Text>
        <Text style={styles.heroDescription}>
          Your all-access digital hub for VNR VJIET — seamless event passes and real-time campus updates at your fingertips.
        </Text>
        <View style={styles.heroButtons}>
          <TouchableOpacity style={styles.btnPrimary} onPress={() => router.push("/events")}>
            <MaterialCommunityIcons name="calendar" size={18} color="#fff" />
            <Text style={styles.btnText}>Explore Events</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.btnSecondary} 
            onPress={() => router.push(user?.role === 'organizer' || user?.role === 'admin' ? "/organizer/dashboard" : "/dashboard")}
          >
            <MaterialCommunityIcons name="view-dashboard" size={18} color="#fff" />
            <Text style={styles.btnTextSecondary}>Dashboard</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Quick Access Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {user?.role === 'organizer' || user?.role === 'admin' ? 'Organizer Tools' : 'Quick Access'}
        </Text>
        <View style={styles.featuresGrid}>
          {features.map((feature, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.featureCard}
              onPress={() => router.push(feature.route as any)}
            >
              <View style={[styles.featureIconContainer, { backgroundColor: `${feature.color}20` }]}>
                <Text style={styles.featureEmoji}>{feature.emoji}</Text>
              </View>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </TouchableOpacity>
          ))}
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
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm, 
    borderRadius: BORDER_RADIUS.md,
    flex: 1,
    minWidth: 140,
    maxWidth: 160,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.xs,
    ...SHADOWS.md,
  },
  btnSecondary: { 
    borderColor: "#fff", 
    borderWidth: 2, 
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm, 
    borderRadius: BORDER_RADIUS.md,
    flex: 1,
    minWidth: 140,
    maxWidth: 160,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.xs,
  },
  btnText: { 
    color: "#fff", 
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
  },
  btnTextSecondary: { 
    color: "#fff", 
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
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
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: SPACING.md,
  },
  featureCard: {
    width: (width - SPACING.md * 3) / 2,
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.md,
  },
  featureIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.sm,
  },
  featureEmoji: {
    fontSize: 32,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.xs,
    textAlign: "center",
  },
  featureDescription: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 16,
  },
});
