/**
 * Firebase Service Layer
 * 
 * Central export point for all Firebase services
 */

// Firebase configuration and initialization
export { app, auth, db, getFirebaseConfig } from './config';

// Authentication services
export {
  signInAnonymouslyAsync,
  getCurrentUserId,
  getCurrentUser,
  isAuthenticated,
  isAnonymousUser,
  subscribeToAuthState,
  signOut,
  upgradeAnonymousAccount,
} from './auth';

// Transaction services
export {
  saveTransactionToFirestore,
  getTransactionsFromFirestore,
  getTransactionFromFirestore,
  updateTransactionInFirestore,
  deleteTransactionFromFirestore,
  clearAllTransactionsFromFirestore,
  subscribeToTransactions,
} from './transactions';

// Type exports
export type { AuthState } from './auth';
