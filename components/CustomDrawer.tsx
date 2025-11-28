import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Alert } from 'react-native';
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from '../src/theme/theme';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'expo-router';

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

const getMenuItems = (userRole?: string): DrawerItem[] => {
  const baseItems: DrawerItem[] = [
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
    },
    {
      name: 'analytics',
      icon: 'chart-line',
      label: 'Analytics',
      description: 'View statistics'
    }
  ];

  // Add role-specific items
  if (userRole === 'organizer' || userRole === 'admin') {
    return [
      ...baseItems.slice(0, 1), // Home
      {
        name: 'organizer/dashboard',
        icon: 'view-dashboard',
        label: 'Organizer Dashboard',
        description: 'Manage your events'
      },
      ...baseItems.slice(1), // Rest of base items
    ];
  } else {
    // Student items
    return [
      ...baseItems.slice(0, 1), // Home
      {
        name: 'dashboard',
        icon: 'view-dashboard',
        label: 'Dashboard',
        description: 'My events and passes'
      },
      ...baseItems.slice(1), // Rest of base items
    ];
  }
};

export default function CustomDrawer({ navigation, state }: CustomDrawerProps) {
  const currentRoute = state.routes[state.index].name;
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleNavigation = (routeName: string) => {
    const href = routeName === 'index'
      ? '/'
      : routeName === 'events/index'
        ? '/events'
        : `/${routeName}`;
    router.push(href as any);
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await logout();
            router.replace("/(auth)/login");
          },
        },
      ]
    );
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
        {getMenuItems(user?.role).map((item, index) => {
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

      {/* User Info & Logout */}
      <View style={styles.userSection}>
        {user && (
          <View style={styles.userInfo}>
            <View style={styles.userAvatar}>
              <Text style={styles.userAvatarText}>{user.name.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={styles.userDetails}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
            </View>
          </View>
        )}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <MaterialCommunityIcons name="logout" size={20} color={COLORS.error} />
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>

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
  userSection: {
    padding: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  userAvatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  userEmail: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.backgroundSecondary,
  },
  logoutButtonText: {
    marginLeft: SPACING.sm,
    fontSize: 16,
    color: COLORS.error,
    fontWeight: '600',
  },
  footer: {
    padding: SPACING.lg,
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
