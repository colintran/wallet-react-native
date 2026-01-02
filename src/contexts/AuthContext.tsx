import React, { createContext, useContext, ReactNode } from 'react';
import { User } from 'firebase/auth';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { useAuth } from '@/hooks/useAuth';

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
 * Wraps the app with authentication context, providing user state
 * to all child components. Handles initial authentication loading state.
 * 
 * @example
 * ```tsx
 * <AuthProvider>
 *   <App />
 * </AuthProvider>
 * ```
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const auth = useAuth();

  // Show loading screen while checking authentication state
  if (auth.loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={styles.loadingText}>Initializing...</Text>
      </View>
    );
  }

  // Show error screen if authentication fails
  if (auth.error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Authentication Error</Text>
        <Text style={styles.errorMessage}>{auth.error.message}</Text>
        <Text style={styles.errorHint}>
          Please check your Firebase configuration and try again.
        </Text>
      </View>
    );
  }

  return (
    <AuthContext.Provider value={auth}>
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
 * @returns Authentication context value
 * @throws Error if used outside of AuthProvider
 * 
 * @example
 * ```tsx
 * const { userId, isAuthenticated } = useAuthContext();
 * 
 * if (!isAuthenticated) {
 *   return <SignInScreen />;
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
  errorHint: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
