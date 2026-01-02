# Firebase Setup Guide

## Prerequisites
- Firebase account (free tier is sufficient)
- Project already has Firebase SDK installed

## Important Note: User ID Configuration

**This app now uses a hardcoded user ID for consistent authentication.**

After completing the Firebase setup below, you must configure your user ID:
- See **[FIREBASE_USER_ID_CONFIG.md](FIREBASE_USER_ID_CONFIG.md)** for detailed instructions
- Quick version: Update `FIREBASE_USER_ID` in `src/constants/index.ts`

---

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

## Step 5: Create Anonymous User & Configure User ID

**IMPORTANT:** This step is required for the app to work.

### Option A: Create User via Firebase Console (Recommended)
1. In Firebase Console, go to **Authentication** → **Users** tab
2. Click **"Add user"** button
3. Select **"Create anonymous user"**
4. Copy the generated **UID** (e.g., `abc123XYZ456def789`)
5. Open `src/constants/index.ts` in your project
6. Update `FIREBASE_USER_ID`:
   ```typescript
   export const FIREBASE_CONFIG = {
     FIREBASE_USER_ID: 'abc123XYZ456def789', // ← Paste your UID here
     USE_FIREBASE: true,
   };
   ```

### Option B: Let App Create User
1. Set any temporary non-empty string in `src/constants/index.ts`
2. Run the app once
3. Check Firebase Console → Authentication → Users for the new UID
4. Copy the UID and update `FIREBASE_USER_ID` in constants
5. Restart the app

📖 **Detailed guide:** See [FIREBASE_USER_ID_CONFIG.md](FIREBASE_USER_ID_CONFIG.md)

## Step 6: Set Firestore Security Rules

1. In Firestore Database, go to **"Rules"** tab
2. Replace the default rules with:

**For Development (Permissive):**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write for development
    match /users/{userId}/transactions/{transactionId} {
      allow read, write: if true;
    }
  }
}
```

**For Production (Restricted):**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Replace 'YOUR_USER_ID_HERE' with your actual user ID from Step 5
    match /users/YOUR_USER_ID_HERE/transactions/{transactionId} {
      allow read, write: if request.auth != null;
    }
    
    // Deny all other access
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

3. Click **"Publish"**

## Step 7: Configure Environment Variables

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

## Step 8: Test the Integration

**Before testing, make sure you completed Step 5 (User ID configuration)!**

1. Restart your Metro bundler:
```bash
npm start
```

2. Clear cache if needed:
```bash
npx expo start --clear
```

3. Open the app - you should see:
   - No "Configuration Error" screen
   - No authentication errors

4. Create a transaction
   - Check console for: `[Firestore] Transaction saved: xxx`
   - Verify in Firebase Console → Firestore Database
   - You should see: `users/{YOUR_USER_ID}/transactions/{transactionId}`
   - All transactions should be under the SAME user ID

## Troubleshooting

### Error: "Firebase User ID not configured"
- You haven't updated `FIREBASE_USER_ID` in `src/constants/index.ts`
- Solution: Complete Step 5 above
- See [FIREBASE_USER_ID_CONFIG.md](FIREBASE_USER_ID_CONFIG.md) for details

### Error: "Missing Firebase configuration fields"
- Check that all environment variables are set in `.env`
- Restart Metro bundler: `npm start`

### Error: "Firebase: Error (auth/api-key-not-valid)"
- Verify API key in `.env` matches Firebase Console
- Ensure no extra spaces or quotes around the key

### Error: "Missing or insufficient permissions"
- Check Firestore security rules match your user ID
- For development, use permissive rules (Step 6)
- Ensure rules are published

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
