# Firebase Setup Guide

## Prerequisites
- Firebase account (free tier is sufficient)
- Project already has Firebase SDK installed

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter project name (e.g., "Personal Wallet Manager")
4. Disable Google Analytics (optional for this app)
5. Click "Create project"

## Step 2: Register Your App

### For Web
1. In Firebase Console, click the **Web icon** (`</>`)
2. Enter app nickname: "Personal Wallet Web"
3. Click "Register app"
4. **Copy the Firebase configuration** (you'll need this for `.env`)

### For iOS (if building native)
1. Click the **iOS icon** 
2. Enter iOS bundle ID from `app.json`
3. Download `GoogleService-Info.plist`
4. Place in `ios/` directory

### For Android (if building native)
1. Click the **Android icon**
2. Enter Android package name from `app.json`
3. Download `google-services.json`
4. Place in `android/app/` directory

## Step 3: Enable Authentication

1. In Firebase Console sidebar, click **"Authentication"**
2. Click **"Get started"**
3. Go to **"Sign-in method"** tab
4. Click on **"Anonymous"**
5. Toggle **"Enable"** switch
6. Click **"Save"**

✅ Anonymous authentication is now enabled!

## Step 4: Create Firestore Database

1. In Firebase Console sidebar, click **"Firestore Database"**
2. Click **"Create database"**
3. Choose **"Start in production mode"** (we'll set custom rules next)
4. Select a Cloud Firestore location (choose closest to your users)
5. Click **"Enable"**

## Step 5: Set Firestore Security Rules

1. In Firestore Database, go to **"Rules"** tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users (including anonymous) to read/write their own data
    match /users/{userId}/transactions/{transactionId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Optionally, allow users to manage their user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click **"Publish"**

### Security Rules Explanation:
- `request.auth != null` - User must be authenticated (including anonymous)
- `request.auth.uid == userId` - User can only access their own data
- Each user's transactions are stored under their unique userId

## Step 6: Configure Environment Variables

1. Copy the Firebase configuration from Step 2
2. Open `.env` file in project root
3. Fill in the values:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXX
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
```

**Important:** 
- Use `EXPO_PUBLIC_` prefix for Expo to expose these variables
- Never commit `.env` file to git (already in `.gitignore`)
- Restart Metro bundler after changing `.env`

## Step 7: Test the Integration

1. Restart your Metro bundler:
```bash
npm start
```

2. Clear cache if needed:
```bash
npx expo start --clear
```

3. Open the app - you should see:
   - Console log: `[Auth] Anonymous sign-in successful. User ID: xxx`
   - No authentication errors

4. Create a transaction
   - Check console for: `[Firestore] Transaction saved: xxx`
   - Verify in Firebase Console → Firestore Database
   - You should see: `users/{userId}/transactions/{transactionId}`

## Troubleshooting

### Error: "Missing Firebase configuration fields"
- Check that all environment variables are set in `.env`
- Restart Metro bundler: `npm start`

### Error: "Firebase: Error (auth/api-key-not-valid)"
- Verify API key in `.env` matches Firebase Console
- Ensure no extra spaces or quotes around the key

### Error: "Missing or insufficient permissions"
- Verify Firestore security rules are published
- Check that Anonymous authentication is enabled

### Error: "Failed to get document because the client is offline"
- Check internet connection
- Firebase automatically queues operations when offline

### Transactions not syncing to Firebase
- Check console logs for errors
- Verify `userId` is not null in `useTransactions` hook
- Check Firestore rules in Firebase Console

## Verify Setup

### In Firebase Console:
1. **Authentication** → Users tab → Should show anonymous users after app use
2. **Firestore Database** → Data tab → Should show `users` collection after creating transactions

### In App Console:
Look for these logs:
```
[Auth] Anonymous sign-in successful. User ID: xyz123...
[useAuth] User already authenticated: xyz123...
[Firestore] Transaction saved: txn_1234...
[useTransactions] Transaction synced to Firebase: txn_1234...
```

## Next Steps

✅ **Phase 1 & 2 Complete!**
- Firebase configured
- Authentication working
- Transactions persisting to Firestore

### Optional Enhancements:
- [ ] Real-time sync with Firestore listeners
- [ ] Offline queue with retry logic
- [ ] Account upgrade (anonymous → email/password)
- [ ] Multi-device sync
- [ ] Cloud Functions for server-side logic

## Data Structure in Firestore

```
users (collection)
└── {userId} (document)
    └── transactions (subcollection)
        ├── txn_1704153600000_abc123 (document)
        │   ├── id: "txn_1704153600000_abc123"
        │   ├── amount: 50.00
        │   ├── category: "Food"
        │   ├── description: "Groceries"
        │   ├── type: "expense"
        │   ├── date: Timestamp
        │   ├── createdAt: Timestamp
        │   └── updatedAt: Timestamp
        └── txn_1704240000000_def456 (document)
            └── ...
```

## Important Notes

- **Anonymous users persist**: User ID survives app restarts
- **Data loss on reinstall**: Anonymous users can't recover data after app reinstall
- **Local-first**: App works offline, syncs when online
- **Optimistic updates**: UI updates immediately, Firebase syncs in background
- **Automatic rollback**: If Firebase fails, local changes are reverted

---

Need help? Check the logs or review the implementation in:
- `src/services/firebase/` - Firebase service layer
- `src/hooks/useAuth.ts` - Authentication hook
- `src/contexts/AuthContext.tsx` - Auth context provider
- `src/hooks/useTransactions.ts` - Transaction management with Firebase
