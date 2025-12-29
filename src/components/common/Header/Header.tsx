import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, useWindowDimensions } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, TYPOGRAPHY, LAYOUT } from '@/theme';

export const Header: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const isActive = (routeName: string) => route.name === routeName;

  const handleNavigate = (routeName: string) => {
    navigation.navigate(routeName as never);
  };

  return (
    <View style={[styles.container, { paddingTop: Platform.OS === 'web' ? SPACING.md : Math.max(insets.top, isLandscape ? SPACING.xs : SPACING.md) }]}>
      <View style={[styles.content, isLandscape && styles.contentLandscape]}>
        {/* Logo */}
        <View style={styles.logo}>
          <Text style={styles.logoEmoji}>💳</Text>
          {Platform.OS === 'web' ? (
            <Text style={styles.logoText}>Personal Wallet Manager XYZ</Text>
          ) : (
            <Text style={styles.logoText}>Wallet XYZ</Text>
          )}
        </View>

        {/* Navigation Menu */}
        <View style={styles.nav}>
          <TouchableOpacity
            style={[styles.navLink, isActive('Transactions') && styles.navLinkActive]}
            onPress={() => handleNavigate('Transactions')}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.navLinkText,
                isActive('Transactions') && styles.navLinkTextActive,
              ]}
            >
              Transactions
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.navLink, isActive('Analytics') && styles.navLinkActive]}
            onPress={() => handleNavigate('Analytics')}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.navLinkText,
                isActive('Analytics') && styles.navLinkTextActive,
              ]}
            >
              Analytics
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 4,
      },
      web: {
        position: 'sticky' as any,
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      },
    }),
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    height: 60,
    maxWidth: 1200,
    marginHorizontal: 'auto',
    width: '100%',
    ...Platform.select({
      web: {
        paddingHorizontal: SPACING.lg,
        height: LAYOUT.headerHeight,
      },
    }),
  },
  contentLandscape: {
    height: 48,
    paddingHorizontal: SPACING.sm,
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    flex: 1,
  },
  logoEmoji: {
    fontSize: Platform.OS === 'web' ? TYPOGRAPHY.fontSize.xxl : TYPOGRAPHY.fontSize.xl,
  },
  logoText: {
    fontSize: Platform.OS === 'web' ? TYPOGRAPHY.fontSize.xxl : TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
  },
  nav: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  navLink: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: LAYOUT.borderRadius.md,
    ...Platform.select({
      web: {
        cursor: 'pointer',
        userSelect: 'none',
      },
    }),
  },
  navLinkActive: {
    backgroundColor: COLORS.primaryLight,
  },
  navLinkText: {
    fontSize: Platform.OS === 'web' ? TYPOGRAPHY.fontSize.md : TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    color: COLORS.text.secondary,
  },
  navLinkTextActive: {
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
  },
});
