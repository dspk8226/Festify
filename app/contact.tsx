import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../src/theme/theme";

export default function ContactScreen() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    
    Alert.alert(
      "Message Sent!",
      "Thank you for your message. We'll get back to you soon!",
      [
        {
          text: "OK",
          onPress: () => setFormData({ name: "", email: "", message: "" })
        }
      ]
    );
  };

  const contactInfo = [
    {
      icon: "email",
      title: "Email",
      value: "hello@festify.app",
      description: "Send us an email anytime"
    },
    {
      icon: "phone",
      title: "Phone",
      value: "+1 (555) 123-4567",
      description: "Call us during business hours"
    },
    {
      icon: "map-marker",
      title: "Office",
      value: "San Francisco, CA",
      description: "Visit us at our headquarters"
    },
    {
      icon: "clock",
      title: "Hours",
      value: "Mon-Fri 9AM-6PM",
      description: "We're here to help"
    },
  ];

  const socialLinks = [
    { name: "Twitter", icon: "twitter", color: "#1DA1F2" },
    { name: "LinkedIn", icon: "linkedin", color: "#0077B5" },
    { name: "GitHub", icon: "github", color: "#333" },
    { name: "Instagram", icon: "instagram", color: "#E4405F" },
  ];

  const faqs = [
    {
      question: "How do I get Festify for my college?",
      answer: "Contact us through this form or email us directly. We'll work with your college administration to set up Festify."
    },
    {
      question: "Is Festify free for students?",
      answer: "Yes! Festify is completely free for students. We believe in making campus life more accessible."
    },
    {
      question: "How secure is my data?",
      answer: "We use enterprise-grade security measures to protect your data. All information is encrypted and stored securely."
    },
    {
      question: "Can I customize Festify for my college?",
      answer: "Absolutely! We offer customization options to match your college's branding and specific needs."
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Get in Touch</Text>
        <Text style={styles.heroSubtitle}>
          Have questions about Festify? Want to bring Festify to your college? We'd love to hear from you!
        </Text>
      </View>

      {/* Contact Form */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Send us a Message</Text>
        <View style={styles.formCard}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Name *</Text>
            <TextInput
              style={styles.input}
              value={formData.name}
              onChangeText={(value) => handleInputChange("name", value)}
              placeholder="Your full name"
              placeholderTextColor={COLORS.textLight}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email *</Text>
            <TextInput
              style={styles.input}
              value={formData.email}
              onChangeText={(value) => handleInputChange("email", value)}
              placeholder="your.email@college.edu"
              placeholderTextColor={COLORS.textLight}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Message *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.message}
              onChangeText={(value) => handleInputChange("message", value)}
              placeholder="Tell us about your needs, questions, or how we can help..."
              placeholderTextColor={COLORS.textLight}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Send Message</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Contact Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Other Ways to Reach Us</Text>
        <View style={styles.contactGrid}>
          {contactInfo.map((info, index) => (
            <View key={index} style={styles.contactCard}>
              <MaterialCommunityIcons name={info.icon as any} size={32} color={COLORS.primary} />
              <Text style={styles.contactTitle}>{info.title}</Text>
              <Text style={styles.contactValue}>{info.value}</Text>
              <Text style={styles.contactDescription}>{info.description}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Social Media */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Follow Us</Text>
        <View style={styles.socialGrid}>
          {socialLinks.map((social, index) => (
            <TouchableOpacity key={index} style={styles.socialCard}>
              <MaterialCommunityIcons name={social.icon as any} size={24} color={social.color} />
              <Text style={styles.socialName}>{social.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* FAQ Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        <View style={styles.faqContainer}>
          {faqs.map((faq, index) => (
            <View key={index} style={styles.faqCard}>
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              <Text style={styles.faqAnswer}>{faq.answer}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* CTA Section */}
      <View style={styles.ctaSection}>
        <Text style={styles.ctaTitle}>Ready to Transform Your Campus?</Text>
        <Text style={styles.ctaSubtitle}>
          Join hundreds of colleges already using Festify to revolutionize their event management.
        </Text>
        <TouchableOpacity style={styles.ctaButton}>
          <Text style={styles.ctaButtonText}>Request a Demo</Text>
      </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2024 Festify. All rights reserved. Made with ❤️ for campus communities.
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
  formCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  inputGroup: {
    marginBottom: SPACING.lg,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: 16,
    color: COLORS.text,
    backgroundColor: COLORS.background,
  },
  textArea: {
    height: 100,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: "center",
    ...SHADOWS.sm,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  contactGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  contactCard: {
    width: "48%",
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.sm,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  contactValue: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "600",
    marginBottom: SPACING.xs,
    textAlign: "center",
  },
  contactDescription: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 16,
  },
  socialGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  socialCard: {
    width: "48%",
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.sm,
  },
  socialName: {
    fontSize: 14,
    color: COLORS.text,
    marginTop: SPACING.sm,
    fontWeight: "600",
  },
  faqContainer: {
    gap: SPACING.md,
  },
  faqCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.sm,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  faqAnswer: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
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
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: SPACING.sm,
    textAlign: "center",
  },
  ctaSubtitle: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    marginBottom: SPACING.lg,
    opacity: 0.9,
    lineHeight: 24,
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
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#E5E7EB",
    textAlign: "center",
    opacity: 0.8,
  },
});