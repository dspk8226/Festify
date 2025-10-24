import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../src/theme/theme";

const { width } = Dimensions.get('window');

export default function TeamScreen() {
  const teamMembers = [
    {
      name: "Saipradhamkanth",
      role: "Lead Developer",
      funFact: "Frontend Wizard who turns coffee into code",
      avatar: "👨‍💻",
      skills: ["React Native", "UI/UX", "Mobile Development"],
      color: COLORS.primary,
      description: "Passionate about creating seamless user experiences and building scalable mobile applications."
    },
    {
      name: "Rithika",
      role: "Product Designer",
      funFact: "Design enthusiast who believes in user-centered solutions",
      avatar: "👩‍🎨",
      skills: ["Design Thinking", "User Research", "Prototyping"],
      color: COLORS.accent,
      description: "Focused on understanding user needs and creating intuitive, accessible designs that solve real problems."
    },
    {
      name: "Deekshitha",
      role: "Backend Architect",
      funFact: "Database whisperer and API optimization guru",
      avatar: "👨‍🔧",
      skills: ["Node.js", "Database Design", "API Development"],
      color: COLORS.info,
      description: "Expert in building robust backend systems and ensuring data security and performance."
    },
  ];

  const teamValues = [
    {
      value: "Innovation",
      description: "We constantly push boundaries to create cutting-edge solutions",
      icon: "lightbulb",
      color: COLORS.accent
    },
    {
      value: "Collaboration",
      description: "We believe great products come from great teamwork",
      icon: "account-group",
      color: COLORS.primary
    },
    {
      value: "User-Centric",
      description: "Every decision we make is guided by user needs and feedback",
      icon: "heart",
      color: COLORS.error
    },
    {
      value: "Excellence",
      description: "We strive for the highest quality in everything we build",
      icon: "star",
      color: COLORS.warning
    },
  ];

  const achievements = [
    {
      title: "10,000+ Downloads",
      description: "Students actively using Festify across campuses",
      icon: "download"
    },
    {
      title: "95% User Satisfaction",
      description: "Based on user feedback and ratings",
      icon: "star"
    },
    {
      title: "Zero Paper Waste",
      description: "100% digital event management system",
      icon: "leaf"
    },
    {
      title: "Award Winner",
      description: "Best Campus Innovation 2024",
      icon: "trophy"
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Meet the Festify Team</Text>
        <Text style={styles.heroSubtitle}>
          Passionate developers and designers from VNR Vignana Jyothi Institute of Engineering & Technology working to revolutionize campus event management.
        </Text>
      </View>

      {/* Team Members */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Team</Text>
        <View style={styles.teamGrid}>
          {teamMembers.map((member, index) => (
            <View key={index} style={styles.memberCard}>
              <View style={[styles.avatarContainer, { backgroundColor: member.color }]}>
                <Text style={styles.avatar}>{member.avatar}</Text>
              </View>
              <Text style={styles.memberName}>{member.name}</Text>
              <Text style={styles.memberRole}>{member.role}</Text>
              <Text style={styles.memberFunFact}>{member.funFact}</Text>
              <Text style={styles.memberDescription}>{member.description}</Text>
              <View style={styles.skillsContainer}>
                {member.skills.map((skill, skillIndex) => (
                  <View key={skillIndex} style={styles.skillTag}>
                    <Text style={styles.skillText}>{skill}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Team Values */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Values</Text>
        <View style={styles.valuesGrid}>
          {teamValues.map((value, index) => (
            <View key={index} style={styles.valueCard}>
              <View style={[styles.valueIcon, { backgroundColor: value.color }]}>
                <MaterialCommunityIcons name={value.icon as any} size={24} color="#fff" />
              </View>
              <Text style={styles.valueTitle}>{value.value}</Text>
              <Text style={styles.valueDescription}>{value.description}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Team Achievements */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Achievements</Text>
        <View style={styles.achievementsGrid}>
          {achievements.map((achievement, index) => (
            <View key={index} style={styles.achievementCard}>
              <MaterialCommunityIcons name={achievement.icon as any} size={32} color={COLORS.primary} />
              <Text style={styles.achievementTitle}>{achievement.title}</Text>
              <Text style={styles.achievementDescription}>{achievement.description}</Text>
        </View>
      ))}
        </View>
      </View>

      {/* Team Story */}
      <View style={styles.storySection}>
        <Text style={styles.storyTitle}>Our Story</Text>
        <Text style={styles.storyText}>
          As students of VNR Vignana Jyothi Institute of Engineering & Technology, we came together with a shared vision: to solve the chaos of campus event management. 
          We've experienced firsthand the frustration of missing events, losing paper passes, and struggling 
          to stay updated with campus activities.
        </Text>
        <Text style={styles.storyText}>
          Through countless hours of research, design thinking, and user interviews, we've built Festify as a prototype 
          to be the solution we wished we had as students. Every feature is designed with real user needs in mind, 
          from the instant QR pass generation to the comprehensive event management system.
        </Text>
        <Text style={styles.storyText}>
          We're not just building an app – we're creating a movement towards more connected, engaged, and 
          sustainable campus communities at VNR Vignana Jyothi Institute of Engineering & Technology.
        </Text>
      </View>

      {/* Join Us Section */}
      <View style={styles.joinSection}>
        <Text style={styles.joinTitle}>Want to Join Our Mission?</Text>
        <Text style={styles.joinSubtitle}>
          We're always looking for passionate individuals who share our vision of transforming campus life.
        </Text>
        <View style={styles.joinBenefits}>
          <View style={styles.joinBenefit}>
            <MaterialCommunityIcons name="rocket-launch" size={24} color={COLORS.accent} />
            <Text style={styles.joinBenefitText}>Work on cutting-edge technology</Text>
          </View>
          <View style={styles.joinBenefit}>
            <MaterialCommunityIcons name="heart" size={24} color={COLORS.error} />
            <Text style={styles.joinBenefitText}>Make a real impact on student life</Text>
          </View>
          <View style={styles.joinBenefit}>
            <MaterialCommunityIcons name="account-group" size={24} color={COLORS.primary} />
            <Text style={styles.joinBenefitText}>Collaborate with amazing people</Text>
          </View>
          <View style={styles.joinBenefit}>
            <MaterialCommunityIcons name="chart-line" size={24} color={COLORS.success} />
            <Text style={styles.joinBenefitText}>Grow your skills and career</Text>
          </View>
        </View>
      </View>

      {/* Contact CTA */}
      <View style={styles.contactSection}>
        <Text style={styles.contactTitle}>Get in Touch</Text>
        <Text style={styles.contactSubtitle}>
          Have questions about Festify or want to collaborate? We'd love to hear from you!
        </Text>
        <View style={styles.contactInfo}>
          <View style={styles.contactItem}>
            <MaterialCommunityIcons name="email" size={20} color={COLORS.primary} />
            <Text style={styles.contactText}>festify@vnrvjiet.in</Text>
          </View>
          <View style={styles.contactItem}>
            <MaterialCommunityIcons name="map-marker" size={20} color={COLORS.primary} />
            <Text style={styles.contactText}>VNR Vignana Jyothi Institute of Engineering & Technology</Text>
          </View>
          <View style={styles.contactItem}>
            <MaterialCommunityIcons name="map-marker" size={20} color={COLORS.primary} />
            <Text style={styles.contactText}>Hyderabad, Telangana</Text>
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
  teamGrid: {
    gap: SPACING.lg,
  },
  memberCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.md,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md,
  },
  avatar: {
    fontSize: 40,
  },
  memberName: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  memberRole: {
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: "600",
    marginBottom: SPACING.sm,
  },
  memberFunFact: {
    fontSize: 14,
    color: COLORS.accent,
    fontStyle: "italic",
    marginBottom: SPACING.md,
    textAlign: "center",
  },
  memberDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: SPACING.md,
    lineHeight: 20,
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: SPACING.xs,
  },
  skillTag: {
    backgroundColor: COLORS.backgroundSecondary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  skillText: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: "600",
  },
  valuesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  valueCard: {
    width: (width - SPACING.md * 3) / 2,
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.sm,
  },
  valueIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.sm,
  },
  valueTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.xs,
    textAlign: "center",
  },
  valueDescription: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 16,
  },
  achievementsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  achievementCard: {
    width: (width - SPACING.md * 3) / 2,
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.sm,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
    textAlign: "center",
  },
  achievementDescription: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 16,
  },
  storySection: {
    backgroundColor: COLORS.card,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  storyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: SPACING.md,
    textAlign: "center",
  },
  storyText: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SPACING.md,
  },
  joinSection: {
    backgroundColor: COLORS.accent,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.lg,
  },
  joinTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: SPACING.sm,
    textAlign: "center",
  },
  joinSubtitle: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    marginBottom: SPACING.lg,
    opacity: 0.9,
  },
  joinBenefits: {
    gap: SPACING.md,
  },
  joinBenefit: {
    flexDirection: "row",
    alignItems: "center",
  },
  joinBenefitText: {
    marginLeft: SPACING.md,
    fontSize: 16,
    color: "#fff",
    flex: 1,
  },
  contactSection: {
    backgroundColor: COLORS.primary,
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: "center",
    ...SHADOWS.lg,
  },
  contactTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: SPACING.sm,
    textAlign: "center",
  },
  contactSubtitle: {
    fontSize: 16,
    color: "#E5E7EB",
    textAlign: "center",
    marginBottom: SPACING.lg,
    lineHeight: 24,
  },
  contactInfo: {
    gap: SPACING.sm,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  contactText: {
    marginLeft: SPACING.sm,
    fontSize: 16,
    color: "#fff",
  },
});