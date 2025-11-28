import { useAuth } from "@/hooks/useAuth";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "@/src/theme/theme";
import { registerSchema, type RegisterInput } from "@/utils/validation";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();
  const [formData, setFormData] = useState<RegisterInput>({
    email: "",
    password: "",
    name: "",
    role: "student",
    studentId: "",
    department: "",
    year: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterInput, string>>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: keyof RegisterInput, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    try {
      registerSchema.parse(formData);
      setErrors({});
      return true;
    } catch (error: any) {
      const newErrors: Partial<Record<keyof RegisterInput, string>> = {};
      if (error.errors) {
        error.errors.forEach((err: any) => {
          newErrors[err.path[0] as keyof RegisterInput] = err.message;
        });
      }
      setErrors(newErrors);
      return false;
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      await register(formData);
      router.replace("/");
    } catch (error: any) {
      const errorMessage = error.message || "Could not create account";
      Alert.alert(
        "Registration Failed", 
        errorMessage,
        errorMessage.includes("server") || errorMessage.includes("connect")
          ? [
              { text: "OK" },
              { 
                text: "Check Server", 
                onPress: () => {
                  Alert.alert(
                    "Server Setup",
                    "Make sure the server is running:\n\n1. Open a terminal\n2. Run: npm run server\n3. Check the server URL in constants/api.ts\n4. Try registering again"
                  );
                }
              }
            ]
          : [{ text: "OK" }]
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.logo}>🎉</Text>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join Festify and discover campus events</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name</Text>
          <View style={[styles.inputContainer, errors.name && styles.inputError]}>
            <MaterialCommunityIcons name="account" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="John Doe"
              placeholderTextColor={COLORS.textLight}
              value={formData.name}
              onChangeText={(value) => handleInputChange("name", value)}
            />
          </View>
          {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <View style={[styles.inputContainer, errors.email && styles.inputError]}>
            <MaterialCommunityIcons name="email" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="your.email@vnrvjiet.in"
              placeholderTextColor={COLORS.textLight}
              value={formData.email}
              onChangeText={(value) => handleInputChange("email", value)}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
          {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <View style={[styles.inputContainer, errors.password && styles.inputError]}>
            <MaterialCommunityIcons name="lock" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="At least 8 characters"
              placeholderTextColor={COLORS.textLight}
              value={formData.password}
              onChangeText={(value) => handleInputChange("password", value)}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>
      {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
    </View>

        {/* Account Type / Role Selection */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Account Type</Text>
          <View style={styles.roleChipsRow}>
            {[
              { label: "Student", value: "student" as const, icon: "school" },
              { label: "Organizer", value: "organizer" as const, icon: "account-group" },
              { label: "Admin", value: "admin" as const, icon: "shield-account" },
            ].map((opt) => (
              <TouchableOpacity
                key={opt.value}
                style={[
                  styles.roleChip,
                  formData.role === opt.value && styles.roleChipActive,
                ]}
                onPress={() => handleInputChange("role", opt.value)}
              >
                <MaterialCommunityIcons
                  name={opt.icon as any}
                  size={18}
                  color={formData.role === opt.value ? "#fff" : COLORS.textSecondary}
                  style={styles.roleChipIcon}
                />
                <Text
                  style={[
                    styles.roleChipText,
                    formData.role === opt.value && styles.roleChipTextActive,
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Student ID (Optional)</Text>
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="card-account-details" size={20} color={COLORS.textSecondary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="STU-2024-001"
              placeholderTextColor={COLORS.textLight}
              value={formData.studentId}
              onChangeText={(value) => handleInputChange("studentId", value)}
            />
          </View>
        </View>

        <TouchableOpacity
          style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitButtonText}>Create Account</Text>
          )}
        </TouchableOpacity>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => router.push("/(auth)/login")}
        >
          <Text style={styles.loginButtonText}>
            Already have an account? <Text style={styles.loginButtonTextBold}>Sign In</Text>
          </Text>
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
  contentContainer: {
    flexGrow: 1,
    padding: SPACING.lg,
  },
  header: {
    alignItems: "center",
    marginTop: SPACING.xl,
    marginBottom: SPACING.xl,
  },
  logo: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
  form: {
    marginTop: SPACING.md,
  },
  inputGroup: {
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    ...SHADOWS.sm,
  },
  inputError: {
    borderColor: COLORS.error,
  },
  inputIcon: {
    marginRight: SPACING.sm,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
    paddingVertical: SPACING.md,
  },
  errorText: {
    fontSize: 12,
    color: COLORS.error,
    marginTop: SPACING.xs,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 52,
    marginTop: SPACING.md,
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
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: SPACING.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    marginHorizontal: SPACING.md,
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  loginButton: {
    alignItems: "center",
    padding: SPACING.md,
  },
  loginButtonText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  loginButtonTextBold: {
    color: COLORS.primary,
    fontWeight: "bold",
  },
  roleChipsRow: {
    flexDirection: "row",
    gap: SPACING.sm,
  },
  roleChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    ...SHADOWS.sm,
  },
  roleChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  roleChipIcon: {
    marginRight: SPACING.xs,
  },
  roleChipText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "600",
  },
  roleChipTextActive: {
    color: "#fff",
  },
});

