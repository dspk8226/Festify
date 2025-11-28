import { Drawer } from "expo-router/drawer";
import { useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import CustomDrawer from "../components/CustomDrawer";
import { COLORS } from "../src/theme/theme";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ActivityIndicator, View, StyleSheet } from "react-native";

function LayoutContent() {
  const { isAuthenticated, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!isAuthenticated && !inAuthGroup) {
      // Redirect to login if not authenticated
      router.replace("/(auth)/login");
    } else if (isAuthenticated && inAuthGroup) {
      // Redirect to home if authenticated and trying to access auth pages
      router.replace("/");
    }
  }, [isAuthenticated, isLoading, segments]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.primary,
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
        drawerStyle: {
          backgroundColor: COLORS.background,
        },
        drawerActiveTintColor: COLORS.primary,
        drawerInactiveTintColor: COLORS.textSecondary,
      }}
    >
      <Drawer.Screen 
        name="index" 
        options={{ 
          title: "Home",
          headerTitle: "Festify",
        }} 
      />
      <Drawer.Screen 
        name="dashboard" 
        options={{ 
          title: "Dashboard",
          headerTitle: "My Dashboard",
        }} 
      />
      <Drawer.Screen 
        name="events/index" 
        options={{ 
          title: "Events",
          headerTitle: "Events",
        }} 
      />
      <Drawer.Screen 
        name="profile" 
        options={{ 
          drawerItemStyle: { display: "none" },
          title: "Profile",
          headerTitle: "My Profile",
        }} 
      />
      <Drawer.Screen 
        name="qr-passes" 
        options={{ 
          drawerItemStyle: { display: "none" },
          title: "QR Passes",
          headerTitle: "My QR Passes",
        }} 
      />
      <Drawer.Screen 
        name="organizer" 
        options={{ 
          drawerItemStyle: { display: "none" },
        }} 
      />
      <Drawer.Screen 
        name="about" 
        options={{ 
          title: "About",
          headerTitle: "About Festify",
        }} 
      />
      <Drawer.Screen 
        name="flow" 
        options={{ 
          drawerItemStyle: { display: "none" },
          title: "How It Works",
          headerTitle: "How Festify Works",
        }} 
      />
      <Drawer.Screen 
        name="features" 
        options={{ 
          drawerItemStyle: { display: "none" },
          title: "Features",
          headerTitle: "Festify Features",
        }} 
      />
      <Drawer.Screen 
        name="team" 
        options={{ 
          title: "Team",
          headerTitle: "Our Team",
        }} 
      />
      <Drawer.Screen 
        name="contact" 
        options={{ 
          title: "Contact",
          headerTitle: "Contact Us",
        }} 
      />
      <Drawer.Screen 
        name="(auth)" 
        options={{ 
          drawerItemStyle: { display: "none" },
        }} 
      />
    </Drawer>
  );
}

export default function Layout() {
  return (
    <AuthProvider>
      <LayoutContent />
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
});
