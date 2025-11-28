import { Stack } from "expo-router";
import { COLORS } from "@/src/theme/theme";

export default function OrganizerLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.primary,
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen 
        name="dashboard" 
        options={{ 
          title: "Organizer Dashboard",
          headerTitle: "Organizer Dashboard",
        }} 
      />
      <Stack.Screen 
        name="create-event" 
        options={{ 
          title: "Create Event",
          headerTitle: "Create Event",
        }} 
      />
      <Stack.Screen 
        name="scanner" 
        options={{ 
          title: "QR Scanner",
          headerTitle: "Scan QR Pass",
        }} 
      />
    </Stack>
  );
}

