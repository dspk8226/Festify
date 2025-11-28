import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, ActivityIndicator } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../../src/theme/theme";
import { useAuth } from "@/hooks/useAuth";
import eventService from "@/services/eventService";
import { Event } from "@/types/event";

const CATEGORIES = ["Technology", "Cultural", "Career", "Sports", "Arts"];

export default function CreateEventScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    longDescription: "",
    category: "Technology",
    date: "",
    time: "",
    endTime: "",
    venue: "",
    address: "",
    maxCapacity: "",
    price: "Free",
    requirements: "",
    contactEmail: user?.email || "",
  });

  const handleSubmit = async () => {
    // Validation
    if (!formData.title.trim()) {
      Alert.alert("Error", "Event title is required");
      return;
    }
    if (!formData.description.trim()) {
      Alert.alert("Error", "Event description is required");
      return;
    }
    if (!formData.date) {
      Alert.alert("Error", "Event date is required");
      return;
    }
    if (!formData.time) {
      Alert.alert("Error", "Event time is required");
      return;
    }
    if (!formData.venue.trim()) {
      Alert.alert("Error", "Venue is required");
      return;
    }
    if (!formData.maxCapacity || parseInt(formData.maxCapacity) < 1) {
      Alert.alert("Error", "Please enter a valid capacity (minimum 1)");
      return;
    }

    setIsLoading(true);
    try {
      const eventData: Partial<Event> = {
        title: formData.title,
        description: formData.description,
        longDescription: formData.longDescription || formData.description,
        category: formData.category,
        date: formData.date,
        time: formData.time,
        endTime: formData.endTime || formData.time,
        venue: formData.venue,
        address: formData.address,
        maxCapacity: parseInt(formData.maxCapacity),
        currentAttendees: 0,
        price: formData.price || "Free",
        organizerContact: formData.contactEmail,
        requirements: formData.requirements 
          ? formData.requirements.split(",").map(r => r.trim())
          : [],
      };

      await eventService.createEvent(eventData);
      Alert.alert(
        "Success!",
        "Event created successfully",
        [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to create event");
    } finally {
      setIsLoading(false);
    }
  };

  const formatDateInput = (text: string) => {
    // Format as YYYY-MM-DD
    const cleaned = text.replace(/\D/g, "");
    if (cleaned.length <= 4) return cleaned;
    if (cleaned.length <= 6) return `${cleaned.slice(0, 4)}-${cleaned.slice(4)}`;
    return `${cleaned.slice(0, 4)}-${cleaned.slice(4, 6)}-${cleaned.slice(6, 8)}`;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Event</Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        {/* Title */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Event Title *</Text>
          <TextInput
            style={styles.input}
            value={formData.title}
            onChangeText={(value) => setFormData({ ...formData, title: value })}
            placeholder="e.g., Tech Innovation Summit"
          />
        </View>

        {/* Description */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Short Description *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={formData.description}
            onChangeText={(value) => setFormData({ ...formData, description: value })}
            placeholder="Brief description of your event"
            multiline
            numberOfLines={3}
          />
        </View>

        {/* Long Description */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Detailed Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={formData.longDescription}
            onChangeText={(value) => setFormData({ ...formData, longDescription: value })}
            placeholder="Full event details, agenda, etc."
            multiline
            numberOfLines={5}
          />
        </View>

        {/* Category */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category *</Text>
          <View style={styles.categoryContainer}>
            {CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryChip,
                  formData.category === category && styles.categoryChipActive,
                ]}
                onPress={() => setFormData({ ...formData, category })}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    formData.category === category && styles.categoryChipTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Date */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Date *</Text>
          <TextInput
            style={styles.input}
            value={formData.date}
            onChangeText={(value) => setFormData({ ...formData, date: formatDateInput(value) })}
            placeholder="YYYY-MM-DD"
            keyboardType="numeric"
            maxLength={10}
          />
        </View>

        {/* Time */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>Start Time *</Text>
            <TextInput
              style={styles.input}
              value={formData.time}
              onChangeText={(value) => setFormData({ ...formData, time: value })}
              placeholder="e.g., 10:00 AM"
            />
          </View>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>End Time</Text>
            <TextInput
              style={styles.input}
              value={formData.endTime}
              onChangeText={(value) => setFormData({ ...formData, endTime: value })}
              placeholder="e.g., 4:00 PM"
            />
          </View>
        </View>

        {/* Venue */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Venue *</Text>
          <TextInput
            style={styles.input}
            value={formData.venue}
            onChangeText={(value) => setFormData({ ...formData, venue: value })}
            placeholder="e.g., Main Auditorium"
          />
        </View>

        {/* Address */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Address</Text>
          <TextInput
            style={styles.input}
            value={formData.address}
            onChangeText={(value) => setFormData({ ...formData, address: value })}
            placeholder="Full address (optional)"
          />
        </View>

        {/* Capacity & Price */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>Max Capacity *</Text>
            <TextInput
              style={styles.input}
              value={formData.maxCapacity}
              onChangeText={(value) => setFormData({ ...formData, maxCapacity: value })}
              placeholder="100"
              keyboardType="numeric"
            />
          </View>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>Price</Text>
            <TextInput
              style={styles.input}
              value={formData.price}
              onChangeText={(value) => setFormData({ ...formData, price: value })}
              placeholder="Free"
            />
          </View>
        </View>

        {/* Requirements */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Requirements (comma-separated)</Text>
          <TextInput
            style={styles.input}
            value={formData.requirements}
            onChangeText={(value) => setFormData({ ...formData, requirements: value })}
            placeholder="e.g., Student ID, Laptop"
          />
        </View>

        {/* Contact Email */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Contact Email</Text>
          <TextInput
            style={styles.input}
            value={formData.contactEmail}
            onChangeText={(value) => setFormData({ ...formData, contactEmail: value })}
            placeholder="contact@example.com"
            keyboardType="email-address"
          />
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <MaterialCommunityIcons name="check" size={20} color="#fff" />
              <Text style={styles.submitButtonText}>Create Event</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    marginRight: SPACING.md,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  form: {
    padding: SPACING.lg,
  },
  inputGroup: {
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: 16,
    color: COLORS.text,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  row: {
    flexDirection: "row",
    gap: SPACING.md,
  },
  halfWidth: {
    flex: 1,
  },
  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
  },
  categoryChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryChipText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "600",
  },
  categoryChipTextActive: {
    color: "#fff",
  },
  submitButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginTop: SPACING.lg,
    gap: SPACING.sm,
    ...SHADOWS.md,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

