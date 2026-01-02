// Income categories
export const INCOME_CATEGORIES = [
  { id: 'salary', label: 'Salary', icon: '💼' },
  { id: 'freelance', label: 'Freelance', icon: '💻' },
  { id: 'investment', label: 'Investment', icon: '📈' },
  { id: 'other', label: 'Other', icon: '📦' },
] as const;

// Expense categories
export const EXPENSE_CATEGORIES = [
  { id: 'food', label: 'Food & Dining', icon: '🍔' },
  { id: 'transport', label: 'Transport', icon: '🚗' },
  { id: 'utilities', label: 'Utilities', icon: '💡' },
  { id: 'entertainment', label: 'Entertainment', icon: '🎬' },
  { id: 'healthcare', label: 'Healthcare', icon: '🏥' },
  { id: 'shopping', label: 'Shopping', icon: '🛍️' },
  { id: 'other', label: 'Other', icon: '📦' },
] as const;

export const TRANSACTION_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense',
} as const;

export const CURRENCY = {
  CODE: 'EUR',
  SYMBOL: '€',
  POSITION: 'before' as const,
};

export const STORAGE_KEYS = {
  TRANSACTIONS: '@wallet_transactions',
};

export const VALIDATION = {
  MAX_AMOUNT: 999999.99,
  MIN_AMOUNT: 0.01,
  MAX_DESCRIPTION_LENGTH: 200,
};

/**
 * Firebase User Configuration
 * 
 * TEMPORARY: Hardcoded user ID for consistent authentication
 * 
 * To set up:
 * 1. Run the app once with Firebase Anonymous Auth
 * 2. Check Firebase Console → Authentication → Users
 * 3. Copy the UID of the user created
 * 4. Paste it here as FIREBASE_USER_ID
 * 
 * Future: Replace with proper account-based authentication
 */
export const FIREBASE_CONFIG = {
  // TODO: Replace this with your actual Firebase user ID
  // Get it from: Firebase Console → Authentication → Users → UID column
  FIREBASE_USER_ID: 'U4l48To5A3dqLAwTq7jqt4sBJRF3',
  
  // Set to false to disable Firebase and use only local storage
  USE_FIREBASE: true,
};
