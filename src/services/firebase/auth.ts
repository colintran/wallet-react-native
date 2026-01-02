import {
  signInAnonymously,
  onAuthStateChanged,
  User,
  UserCredential,
  linkWithCredential,
  EmailAuthProvider,
} from 'firebase/auth';
import { auth } from './config';

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: Error | null;
}

/**
 * Signs in user anonymously
 * 
 * Creates a new anonymous user account if one doesn't exist.
 * Returns the user's unique ID (uid) which is used for Firestore operations.
 * 
 * @returns Promise<string> The authenticated user's unique ID
 * @throws Error if sign-in fails
 */
export const signInAnonymouslyAsync = async (): Promise<string> => {
  try {
    const userCredential: UserCredential = await signInAnonymously(auth);
    const userId = userCredential.user.uid;

    console.log('[Auth] Anonymous sign-in successful. User ID:', userId);
    return userId;
  } catch (error) {
    console.error('[Auth] Error signing in anonymously:', error);
    throw error;
  }
};

/**
 * Gets current authenticated user's ID
 * 
 * @returns string | null The user ID if authenticated, null otherwise
 */
export const getCurrentUserId = (): string | null => {
  return auth.currentUser?.uid ?? null;
};

/**
 * Gets current authenticated user
 * 
 * @returns User | null The Firebase user object if authenticated, null otherwise
 */
export const getCurrentUser = (): User | null => {
  return auth.currentUser;
};

/**
 * Checks if user is currently authenticated
 * 
 * @returns boolean True if user is authenticated (including anonymous), false otherwise
 */
export const isAuthenticated = (): boolean => {
  return auth.currentUser !== null;
};

/**
 * Checks if current user is anonymous
 * 
 * @returns boolean True if user is anonymous, false otherwise
 */
export const isAnonymousUser = (): boolean => {
  return auth.currentUser?.isAnonymous ?? false;
};

/**
 * Subscribes to authentication state changes
 * 
 * This listener is called whenever the user's sign-in state changes:
 * - User signs in
 * - User signs out
 * - Auth state is restored on app launch
 * 
 * @param callback Function to call when auth state changes
 * @returns Function to unsubscribe from auth state changes
 */
export const subscribeToAuthState = (
  callback: (user: User | null) => void
): (() => void) => {
  return onAuthStateChanged(auth, (user) => {
    if (user) {
      console.log('[Auth] User authenticated:', {
        uid: user.uid,
        isAnonymous: user.isAnonymous,
      });
    } else {
      console.log('[Auth] No user authenticated');
    }
    callback(user);
  });
};

/**
 * Signs out the current user
 * 
 * @throws Error if sign-out fails
 */
export const signOut = async (): Promise<void> => {
  try {
    await auth.signOut();
    console.log('[Auth] User signed out successfully');
  } catch (error) {
    console.error('[Auth] Error signing out:', error);
    throw error;
  }
};

/**
 * Upgrades anonymous account to email/password account
 * 
 * This preserves all user data under the same userId.
 * The anonymous account is converted to a permanent account.
 * 
 * @param email User's email address
 * @param password User's password
 * @returns Promise<void>
 * @throws Error if upgrade fails or no anonymous user exists
 */
export const upgradeAnonymousAccount = async (
  email: string,
  password: string
): Promise<void> => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error('No user is currently signed in');
  }

  if (!user.isAnonymous) {
    throw new Error('Current user is not anonymous');
  }

  try {
    const credential = EmailAuthProvider.credential(email, password);
    await linkWithCredential(user, credential);

    console.log('[Auth] Account upgraded successfully. User ID unchanged:', user.uid);
  } catch (error) {
    console.error('[Auth] Error upgrading anonymous account:', error);
    throw error;
  }
};
