# Plan: Real-time Firebase Sync with Multi-Device Support
Implement real-time synchronization using Firestore onSnapshot listener, removing local storage entirely and relying on Firestore's built-in offline cache as the single source of truth.

# Steps
## Add subscribeToTransactions in transactions.ts 
- Import onSnapshot from firebase/firestore, create exported function subscribeToTransactions(userId: string, callback: (transactions: Transaction[]) => void): () => void that uses onSnapshot(query(collection(db, 'users', userId, 'transactions'), orderBy('date', 'desc'))), maps snapshot docs with fromFirebaseTransaction, invokes callback with transaction array, returns unsubscribe function

## Replace loading logic in useTransactions.ts 
- Delete loadTransactions function (lines 18-33) and its useEffect (lines 35-37), remove StorageService import, add new useEffect with [userId, isAuthenticated] dependencies that subscribes via subscribeToTransactions(userId, (data) => { setTransactions(data); setLoading(false); setError(null); }) when authenticated, sets empty state when not authenticated, returns cleanup unsubscribe

## Simplify CRUD operations
- Remove all StorageService calls (lines 53, 92, 127), remove optimistic updates (setTransactions calls on lines 51, 89-91, 123), remove rollback logic (lines 66-68, 107-109, 136-141), keep only Firebase write operations with setSyncStatus tracking, let real-time listener update state automatically after Firebase confirms write

## Keep refresh as no-op
 - Change refresh: loadTransactions to refresh: () => Promise.resolve() in return statement for pull-to-refresh UI compatibility (listener handles updates automatically)

## Delete storage.ts
 - Remove the entire file since transactions no longer use local storage