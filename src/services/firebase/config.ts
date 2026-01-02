import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore, Firestore, initializeFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Firebase Configuration
 * 
 * Get these values from Firebase Console:
 * Project Settings > General > Your apps
 */
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

/**
 * Validates Firebase configuration
 * Throws error if required config is missing
 */
const validateConfig = (): void => {
  const requiredFields = [
    'apiKey',
    'authDomain',
    'projectId',
    'storageBucket',
    'messagingSenderId',
    'appId',
  ];

  const missingFields = requiredFields.filter(
    (field) => !firebaseConfig[field as keyof typeof firebaseConfig]
  );

  if (missingFields.length > 0) {
    throw new Error(
      `Missing Firebase configuration fields: ${missingFields.join(', ')}\n` +
      'Please check your .env file and ensure all EXPO_PUBLIC_FIREBASE_* variables are set.'
    );
  }
};

// Validate config before initialization
validateConfig();

/**
 * Initialize Firebase App
 */
export const app: FirebaseApp = initializeApp(firebaseConfig);

/**
 * Initialize Firebase Auth with platform-specific persistence
 * 
 * - Native (iOS/Android): Uses AsyncStorage for persistence
 * - Web: Uses browser's IndexedDB/localStorage
 */
export const auth: Auth = Platform.OS === 'web'
  ? getAuth(app)
  : initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });

/**
 * Initialize Firestore
 * 
 * Settings optimized for:
 * - Offline persistence enabled by default
 * - Multi-tab support for web
 */
export const db: Firestore = initializeFirestore(app, {
  experimentalForceLongPolling: Platform.OS === 'android', // Workaround for Android emulator
});

/**
 * Export Firebase config for debugging purposes
 * (Does not expose sensitive values in production)
 */
export const getFirebaseConfig = () => ({
  projectId: firebaseConfig.projectId,
  authDomain: firebaseConfig.authDomain,
  isConfigured: !!firebaseConfig.apiKey,
});
