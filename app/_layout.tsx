import { Drawer } from "expo-router/drawer";
import CustomDrawer from "../components/CustomDrawer";
import { COLORS } from "../src/theme/theme";

export default function Layout() {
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
        name="events/index" 
        options={{ 
          title: "Events",
          headerTitle: "Events",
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
          title: "How It Works",
          headerTitle: "How Festify Works",
        }} 
      />
      <Drawer.Screen 
        name="features" 
        options={{ 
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
    </Drawer>
  );
}
