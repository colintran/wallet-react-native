import React, { createContext, useContext, ReactNode, useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { FIREBASE_CONFIG } from '@/constants';

/**
 * Authentication Context Value Interface
 */
interface AuthContextValue {
  user: User | null;
  userId: string | null;
  loading: boolean;
  error: Error | null;
  isAuthenticated: boolean;
  isAnonymous: boolean;
}

/**
 * Authentication Context
 */
const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/**
 * Authentication Provider Props
 */
interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Authentication Provider Component
 * 
 * TEMPORARY IMPLEMENTATION: Uses hardcoded user ID from constants
 * for consistent authentication across app sessions.
 * 
 * @example
 * ```tsx
 * <AuthProvider>
 *   <App />
 * </AuthProvider>
 * ```
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Validate hardcoded user ID configuration
    const validateConfig = () => {
      if (!FIREBASE_CONFIG.FIREBASE_USER_ID || FIREBASE_CONFIG.FIREBASE_USER_ID === 'YOUR_USER_ID_HERE') {
        setError(new Error(
          'Firebase User ID not configured.\n\n' +
          'Please update FIREBASE_USER_ID in src/constants/index.ts\n' +
          'See FIREBASE_SETUP.md for instructions.'
        ));
      }
      setLoading(false);
    };

    validateConfig();
  }, []);

  // Mock auth value using hardcoded user ID
  const authValue: AuthContextValue = {
    user: null, // No Firebase user object needed for now
    userId: FIREBASE_CONFIG.FIREBASE_USER_ID !== 'YOUR_USER_ID_HERE' 
      ? FIREBASE_CONFIG.FIREBASE_USER_ID 
      : null,
    loading,
    error,
    isAuthenticated: !!FIREBASE_CONFIG.FIREBASE_USER_ID && FIREBASE_CONFIG.FIREBASE_USER_ID !== 'YOUR_USER_ID_HERE',
    isAnonymous: true, // Treating hardcoded user as anonymous for now
  };

  // Show loading screen while checking authentication state
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={styles.loadingText}>Initializing...</Text>
      </View>
    );
  }

  // Show error screen if authentication fails
  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Configuration Error</Text>
        <Text style={styles.errorMessage}>{error.message}</Text>
      </View>
    );
  }

  return (
    <AuthContext.Provider value={authValue}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Authentication Context Hook
 * 
 * Provides access to authentication state throughout the app.
 * Must be used within an AuthProvider.
 * 
 * TEMPORARY: Returns hardcoded user ID from constants
 * 
 * @returns Authentication context value
 * @throws Error if used outside of AuthProvider
 * 
 * @example
 * ```tsx
 * const { userId, isAuthenticated } = useAuthContext();
 * 
 * if (!isAuthenticated) {
 *   return <ErrorScreen />;
 * }
 * 
 * return <MainApp userId={userId} />;
 * ```
 */
export const useAuthContext = (): AuthContextValue => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  
  return context;
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 24,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#dc2626',
    marginBottom: 12,
  },
  errorMessage: {
    fontSize: 14,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 8,
  },
});
