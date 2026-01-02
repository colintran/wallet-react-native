rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow access only to your specific user ID
    match /users/{userId}/transactions/{transactionId} {
      // Replace with your actual user ID from constants/index.ts
      allow read, write: if userId == 'U4l48To5A3dqLAwTq7jqt4sBJRF3';
    }
    
    // Block all other paths
    match /{document=**} {
      allow read, write: if false;
    }
  }
}