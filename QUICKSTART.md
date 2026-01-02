# Quick Start: Configure Your User ID

## 🎯 What You Need To Do

Get your Firebase user ID and paste it into the code. That's it!

## 📋 3-Step Configuration

### Step 1: Get Your User ID from Firebase

1. Open [Firebase Console](https://console.firebase.google.com/)
2. Go to your project
3. Click **Authentication** → **Users** tab
4. If no users exist: Click **"Add user"** → **"Create anonymous user"**
5. **Copy the UID** (looks like: `abc123XYZ456def789`)

### Step 2: Paste It In Your Code

1. Open file: `src/constants/index.ts`
2. Find this section at the bottom:
   ```typescript
   export const FIREBASE_CONFIG = {
     FIREBASE_USER_ID: 'YOUR_USER_ID_HERE', // ← This line
     USE_FIREBASE: true,
   };
   ```
3. Replace `'YOUR_USER_ID_HERE'` with your actual UID:
   ```typescript
   export const FIREBASE_CONFIG = {
     FIREBASE_USER_ID: 'abc123XYZ456def789', // ← Your UID here
     USE_FIREBASE: true,
   };
   ```

### Step 3: Restart App

```bash
# Stop Metro bundler (Ctrl+C or Cmd+C)
# Start fresh
npm start
```

## ✅ How to Verify It's Working

1. **App launches** without "Configuration Error"
2. **Create a transaction** in the app
3. **Check Firebase Console** → Firestore Database
4. You should see:
   ```
   users/{YOUR_USER_ID}/transactions/{transaction_id}
   ```
5. **Create another transaction** - it should appear under the SAME user ID

## ❌ Common Errors

### "Firebase User ID not configured"
→ You forgot Step 2. Update `src/constants/index.ts`

### Transactions disappear or appear empty
→ Wrong user ID. Check Firebase Console for correct UID

### "Missing or insufficient permissions"
→ Update Firestore rules (see main setup guide)

## 📁 File Location

```
wallet-react-native/
└── src/
    └── constants/
        └── index.ts    ← Edit this file (scroll to bottom)
```

## 🔧 Example Configuration

**Before:**
```typescript
export const FIREBASE_CONFIG = {
  FIREBASE_USER_ID: 'YOUR_USER_ID_HERE',
  USE_FIREBASE: true,
};
```

**After:**
```typescript
export const FIREBASE_CONFIG = {
  FIREBASE_USER_ID: 'tK9xMjP2vLaQ8RnS4WbXc1YzA0D',  // ← Real UID from Firebase
  USE_FIREBASE: true,
};
```

## 📖 Need More Details?

- **Full guide:** [FIREBASE_USER_ID_CONFIG.md](FIREBASE_USER_ID_CONFIG.md)
- **Firebase setup:** [FIREBASE_SETUP.md](FIREBASE_SETUP.md)

---

**That's it!** Three steps and you're done. 🚀
