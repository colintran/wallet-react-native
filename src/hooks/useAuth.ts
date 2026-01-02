import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import {
  signInAnonymouslyAsync,
  getCurrentUserId,
  getCurrentUser,
  subscribeToAuthState,
  isAnonymousUser,
} from '@/services/firebase';

/**
 * Authentication Hook
 * 
 * Manages Firebase authentication state and provides auth utilities.
 * Automatically signs in users anonymously on first launch.
 * 
 * @returns Authentication state and user information
 * 
 * @example
 * ```tsx
 * const { user, userId, loading, error, isAuthenticated } = useAuth();
 * 
 * if (loading) return <LoadingScreen />;
 * if (error) return <ErrorScreen error={error} />;
 * 
 * return <Dashboard userId={userId} />;
 * ```
 */
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;

    // Subscribe to auth state changes
    const unsubscribe = subscribeToAuthState((firebaseUser) => {
      if (!isMounted) return;

      setUser(firebaseUser);
      setUserId(firebaseUser?.uid ?? null);

      // If user is signed in, stop loading
      if (firebaseUser) {
        setLoading(false);
        setError(null);
      }
    });

    // Initialize authentication
    const initAuth = async () => {
      try {
        const currentUserId = getCurrentUserId();

        if (!currentUserId) {
          // No user exists, sign in anonymously
          console.log('[useAuth] No user found, signing in anonymously...');
          const newUserId = await signInAnonymouslyAsync();
          
          if (isMounted) {
            setUserId(newUserId);
            setUser(getCurrentUser());
            setLoading(false);
          }
        } else {
          // User already exists
          console.log('[useAuth] User already authenticated:', currentUserId);
          
          if (isMounted) {
            setUserId(currentUserId);
            setUser(getCurrentUser());
            setLoading(false);
          }
        }
      } catch (err) {
        console.error('[useAuth] Authentication error:', err);
        
        if (isMounted) {
          setError(err as Error);
          setLoading(false);
        }
      }
    };

    initAuth();

    // Cleanup subscription on unmount
    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  return {
    user,
    userId,
    loading,
    error,
    isAuthenticated: !!user,
    isAnonymous: isAnonymousUser(),
  };
};
