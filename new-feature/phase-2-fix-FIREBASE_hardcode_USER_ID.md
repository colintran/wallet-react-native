# Firebase User ID Configuration Guide

## Problem Solved
Firebase Anonymous Authentication creates a new user ID on every app launch, causing transactions to be scattered across multiple user IDs. This temporary solution uses a single hardcoded user ID for consistent data storage.

## Quick Setup (3 Steps)

### Step 1: Create a Firebase Anonymous User

**Using Firebase Console**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Navigate to **Authentication** → **Users** tab
4. Copy the generated **UID** (e.g., `abc123XYZ456def789`)

### Step 2: Configure User ID in Code

Open `src/constants/index.ts` and update:

```typescript
export const FIREBASE_CONFIG = {
  // Replace with your actual Firebase user ID from Step 1
  FIREBASE_USER_ID: 'abc123XYZ456def789', // ← Paste your UID here
  
  // Keep this true to use Firebase
  USE_FIREBASE: true,
};
```

### Step 3: Restart App

```bash
# Stop Metro bundler (Ctrl+C)
# Restart with cache clear
npx expo start --clear
```

## Verification

### ✅ Success Indicators

1. **App launches without errors**
2. **Console shows:** 
   ```
   [useTransactions] Transaction synced to Firebase: txn_xxx
   ```
3. **Firebase Console shows transactions under same user:**
   ```
   Firestore Database → users/{YOUR_USER_ID}/transactions
   ```

### ❌ Error Messages

**"Firebase User ID not configured"**
- You haven't updated `FIREBASE_USER_ID` in `src/constants/index.ts`
- Solution: Follow Step 2 above

**"Missing or insufficient permissions"**
- Your Firestore security rules need updating
- Solution: See Firestore Rules section below

## File Structure

```
src/
└── constants/
    └── index.ts          ← Edit this file

Configuration location:
export const FIREBASE_CONFIG = {
  FIREBASE_USER_ID: 'YOUR_USER_ID_HERE', // ← Update this line
  USE_FIREBASE: true,
};
```

## Firestore Security Rules

Since we're using a hardcoded user ID, update your Firestore rules:

### Option A: Development (Permissive)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write to the specific hardcoded user
    match /users/{userId}/transactions/{transactionId} {
      allow read, write: if true; // Open access for development
    }
  }
}
```

### Option B: Production (Restricted)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Only allow access to your specific user ID
    match /users/abc123XYZ456def789/transactions/{transactionId} {
      allow read, write: if request.auth != null;
    }
    
    // Deny all other access
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

**Note:** Replace `abc123XYZ456def789` with your actual user ID.

## How It Works

### Before (Problem)
```
App Launch 1 → Firebase creates User A → Transactions stored under User A
App Launch 2 → Firebase creates User B → Transactions stored under User B
App Launch 3 → Firebase creates User C → Transactions stored under User C
Result: Data scattered across multiple users ❌
```

### After (Solution)
```
App Launch 1 → Use hardcoded User ID → Transactions stored under User ID
App Launch 2 → Use hardcoded User ID → Transactions stored under User ID
App Launch 3 → Use hardcoded User ID → Transactions stored under User ID
Result: All data under same user ✅
```

## Testing Different User IDs

To test with multiple users (e.g., development vs production):

1. Create multiple anonymous users in Firebase Console
2. Copy their UIDs
3. Switch between them in `src/constants/index.ts`:

```typescript
// Development user
const DEV_USER_ID = 'dev_user_abc123';

// Production user
const PROD_USER_ID = 'prod_user_xyz789';

export const FIREBASE_CONFIG = {
  FIREBASE_USER_ID: __DEV__ ? DEV_USER_ID : PROD_USER_ID,
  USE_FIREBASE: true,
};
```

## Disabling Firebase (Local-Only Mode)

To use only local storage without Firebase:

```typescript
export const FIREBASE_CONFIG = {
  FIREBASE_USER_ID: 'dummy_id', // Not used when Firebase disabled
  USE_FIREBASE: false, // ← Set to false
};
```

## Environment-Based Configuration (Advanced)

For production apps, use environment variables:

### 1. Update `.env`:
```env
EXPO_PUBLIC_FIREBASE_USER_ID=your_production_user_id
```

### 2. Update `src/constants/index.ts`:
```typescript
export const FIREBASE_CONFIG = {
  FIREBASE_USER_ID: process.env.EXPO_PUBLIC_FIREBASE_USER_ID || 'YOUR_USER_ID_HERE',
  USE_FIREBASE: true,
};
```

### 3. Use `.env.development` and `.env.production`:
```
.env.development → Dev user ID
.env.production  → Prod user ID
```

## Common Issues

### Issue: "Cannot read property 'transactions' of undefined"
**Cause:** User ID is not set or incorrect  
**Solution:** Verify user ID exists in Firebase Console → Authentication

### Issue: Transactions appear then disappear
**Cause:** Firestore security rules blocking access  
**Solution:** Update security rules (see above)

### Issue: Different transactions on different devices
**Cause:** Each device using different hardcoded user ID  
**Solution:** Ensure all devices use the same `FIREBASE_USER_ID`

## Migration from Anonymous Auth

If you have transactions under old anonymous users:

1. Identify old user IDs in Firebase Console
2. Use Firebase Console or Cloud Functions to migrate data
3. Copy transactions from `users/{oldUserId}/transactions` to `users/{newUserId}/transactions`

## Future Improvements

This is a **temporary solution**. Future enhancements:

- [ ] Device-based persistent user ID (using device UUID)
- [ ] Proper account system with email/password
- [ ] Multi-device sync with account linking
- [ ] Secure user ID storage (Expo SecureStore)
- [ ] Cloud Functions for user management

## Summary

✅ **What this solves:** Consistent user ID across app sessions  
⚠️ **Limitation:** Hardcoded value must be manually set  
🎯 **Best for:** Development, testing, single-user apps  
🚀 **Production ready:** With environment variable configuration

---

**Quick Reference:**
- Configuration file: `src/constants/index.ts`
- Update value: `FIREBASE_CONFIG.FIREBASE_USER_ID`
- Get user ID from: Firebase Console → Authentication → Users → UID column
