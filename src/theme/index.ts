export const COLORS = {
  primary: '#3b82f6',
  primaryLight: '#dbeafe',
  secondary: '#6b7280',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
  
  background: '#ffffff',
  backgroundSecondary: '#f9fafb',
  surface: '#f9fafb',
  border: '#e5e7eb',
  hover: '#f3f4f6',
  shadow: 'rgba(0, 0, 0, 0.1)',
  
  text: {
    primary: '#111827',
    secondary: '#6b7280',
    light: '#9ca3af',
    inverse: '#ffffff',
  },
  
  income: '#10b981',
  expense: '#ef4444',
  
  // Category colors matching UI description
  categories: {
    // Expense categories
    food: '#ef4444',           // Red
    transport: '#f97316',      // Orange
    utilities: '#06b6d4',      // Cyan
    entertainment: '#ec4899',  // Pink
    healthcare: '#14b8a6',     // Teal
    shopping: '#f97316',       // Orange
    // Income categories
    salary: '#10b981',         // Green
    freelance: '#8b5cf6',      // Purple
    investment: '#3b82f6',     // Blue
    other: '#6b7280',          // Gray
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const TYPOGRAPHY = {
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const LAYOUT = {
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999,
  },
  shadow: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 5,
    },
  },
  headerHeight: 64,
};
