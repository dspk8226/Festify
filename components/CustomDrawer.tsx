import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from '../src/theme/theme';

interface DrawerItem {
  name: string;
  icon: string;
  label: string;
  description: string;
}

interface CustomDrawerProps {
  navigation: any;
  state: any;
}

const menuItems: DrawerItem[] = [
  {
    name: 'index',
    icon: 'home',
    label: 'Home',
    description: 'Welcome to Festify'
  },
  {
    name: 'events/index',
    icon: 'calendar',
    label: 'Events',
    description: 'Browse campus events'
  },
  {
    name: 'about',
    icon: 'information',
    label: 'About',
    description: 'Learn about Festify'
  },
  {
    name: 'flow',
    icon: 'arrow-right-circle',
    label: 'How It Works',
    description: 'See the process flow'
  },
  {
    name: 'features',
    icon: 'star',
    label: 'Features',
    description: 'App capabilities'
  },
  {
    name: 'team',
    icon: 'account-group',
    label: 'Team',
    description: 'Meet our team'
  },
  {
    name: 'contact',
    icon: 'email',
    label: 'Contact',
    description: 'Get in touch'
  }
];

export default function CustomDrawer({ navigation, state }: CustomDrawerProps) {
  const currentRoute = state.routes[state.index].name;

  const handleNavigation = (routeName: string) => {
    navigation.navigate(routeName);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoEmoji}>🎉</Text>
          <Text style={styles.logoText}>Festify</Text>
        </View>
        <Text style={styles.tagline}>All Your College Events. One Festify.</Text>
      </View>

      {/* Menu Items */}
      <ScrollView style={styles.menuContainer} showsVerticalScrollIndicator={false}>
        {menuItems.map((item, index) => {
          const isActive = currentRoute === item.name || 
            (item.name === 'events/index' && currentRoute === 'events');
          return (
            <TouchableOpacity
              key={index}
              style={[styles.menuItem, isActive && styles.activeMenuItem]}
              onPress={() => handleNavigation(item.name)}
            >
              <View style={styles.menuItemContent}>
                <View style={[styles.menuIcon, isActive && styles.activeMenuIcon]}>
                  <MaterialCommunityIcons 
                    name={item.icon as any} 
                    size={24} 
                    color={isActive ? '#fff' : COLORS.primary} 
                  />
                </View>
                <View style={styles.menuTextContainer}>
                  <Text style={[styles.menuLabel, isActive && styles.activeMenuLabel]}>
                    {item.label}
                  </Text>
                  <Text style={[styles.menuDescription, isActive && styles.activeMenuDescription]}>
                    {item.description}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Made with ❤️ for campus communities</Text>
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </View>
    </View>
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
    paddingTop: SPACING.xl,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  logoEmoji: {
    fontSize: 32,
    marginRight: SPACING.sm,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  tagline: {
    fontSize: 14,
    color: '#E5E7EB',
    lineHeight: 20,
  },
  menuContainer: {
    flex: 1,
    padding: SPACING.md,
  },
  menuItem: {
    marginBottom: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
  },
  activeMenuItem: {
    backgroundColor: COLORS.primary,
    ...SHADOWS.md,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
  },
  menuIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  activeMenuIcon: {
    backgroundColor: COLORS.accent,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  activeMenuLabel: {
    color: '#fff',
  },
  menuDescription: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  activeMenuDescription: {
    color: '#E5E7EB',
  },
  footer: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  versionText: {
    fontSize: 10,
    color: COLORS.textLight,
  },
});
