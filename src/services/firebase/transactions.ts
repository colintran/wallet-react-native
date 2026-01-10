import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  query,
  orderBy,
  onSnapshot,
  Timestamp,
  QuerySnapshot,
  DocumentData,
} from 'firebase/firestore';
import { db } from './config';
import { Transaction } from '@/types/transaction';

/**
 * Firebase Transaction Type
 * Extends base Transaction with Firebase-specific fields
 */
interface FirebaseTransaction extends Omit<Transaction, 'date' | 'createdAt' | 'updatedAt'> {
  date: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * Converts local Transaction to Firebase format
 * 
 * @param transaction Local transaction object
 * @returns FirebaseTransaction Firebase-compatible transaction
 */
const toFirebaseTransaction = (transaction: Transaction): FirebaseTransaction => {
  return {
    ...transaction,
    date: Timestamp.fromDate(new Date(transaction.date)),
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  };
};

/**
 * Converts Firebase transaction to local format
 * 
 * @param data Firebase document data
 * @returns Transaction Local transaction object
 */
const fromFirebaseTransaction = (data: DocumentData): Transaction => {
  // Helper function to safely convert timestamp or string to ISO string
  const toISOString = (field: any): string => {
    if (!field) {
      return new Date().toISOString(); // Fallback to current time
    }
    if (typeof field === 'string') {
      return field; // Already an ISO string
    }
    if (field.toDate && typeof field.toDate === 'function') {
      return field.toDate().toISOString(); // Firestore Timestamp
    }
    return new Date().toISOString(); // Fallback
  };

  return {
    id: data.id,
    amount: data.amount,
    category: data.category,
    description: data.description,
    type: data.type,
    date: toISOString(data.date),
    createdAt: toISOString(data.createdAt),
    updatedAt: toISOString(data.updatedAt),
  };
};

/**
 * Saves a transaction to Firebase Firestore
 * 
 * @param userId User's unique identifier
 * @param transaction Transaction to save
 * @throws Error if save operation fails
 */
export const saveTransactionToFirestore = async (
  userId: string,
  transaction: Transaction
): Promise<void> => {
  try {
    const transactionRef = doc(
      db,
      'users',
      userId,
      'transactions',
      transaction.id
    );

    const firebaseTransaction = toFirebaseTransaction(transaction);

    await setDoc(transactionRef, firebaseTransaction);

    console.log('[Firestore] Transaction saved:', transaction.id);
  } catch (error) {
    console.error('[Firestore] Error saving transaction:', error);
    throw error;
  }
};

/**
 * Retrieves all transactions for a user from Firestore
 * 
 * @param userId User's unique identifier
 * @returns Promise<Transaction[]> Array of transactions
 * @throws Error if retrieval fails
 */
export const getTransactionsFromFirestore = async (
  userId: string
): Promise<Transaction[]> => {
  try {
    const transactionsRef = collection(db, 'users', userId, 'transactions');
    const q = query(transactionsRef, orderBy('date', 'desc'));

    const querySnapshot: QuerySnapshot<DocumentData> = await getDocs(q);

    const transactions: Transaction[] = querySnapshot.docs.map((doc) =>
      fromFirebaseTransaction(doc.data())
    );

    console.log('[Firestore] Retrieved', transactions.length, 'transactions');
    return transactions;
  } catch (error) {
    console.error('[Firestore] Error retrieving transactions:', error);
    throw error;
  }
};

/**
 * Subscribe to real-time updates for all transactions for a user
 * 
 * @param userId User's unique identifier
 * @param callback Function to call with updated transactions
 * @returns Unsubscribe function to stop listening
 */
export const subscribeToTransactions = (
  userId: string,
  callback: (transactions: Transaction[]) => void
): (() => void) => {
  const transactionsRef = collection(db, 'users', userId, 'transactions');
  const q = query(transactionsRef, orderBy('date', 'desc'));

  const unsubscribe = onSnapshot(
    q,
    (querySnapshot) => {
      const transactions: Transaction[] = querySnapshot.docs.map((doc) =>
        fromFirebaseTransaction(doc.data())
      );
      console.log('[Firestore] Real-time update:', transactions.length, 'transactions');
      callback(transactions);
    },
    (error) => {
      console.error('[Firestore] Error in real-time listener:', error);
      // Error is logged but we rely on Firestore's automatic retry
      // Stale cache data will continue to be served
    }
  );

  return unsubscribe;
};

/**
 * Retrieves a single transaction by ID
 * 
 * @param userId User's unique identifier
 * @param transactionId Transaction ID to retrieve
 * @returns Promise<Transaction | null> Transaction if found, null otherwise
 * @throws Error if retrieval fails
 */
export const getTransactionFromFirestore = async (
  userId: string,
  transactionId: string
): Promise<Transaction | null> => {
  try {
    const transactionRef = doc(
      db,
      'users',
      userId,
      'transactions',
      transactionId
    );

    const docSnap = await getDoc(transactionRef);

    if (docSnap.exists()) {
      return fromFirebaseTransaction(docSnap.data());
    }

    console.log('[Firestore] Transaction not found:', transactionId);
    return null;
  } catch (error) {
    console.error('[Firestore] Error retrieving transaction:', error);
    throw error;
  }
};

/**
 * Updates an existing transaction in Firestore
 * 
 * @param userId User's unique identifier
 * @param transactionId Transaction ID to update
 * @param updates Partial transaction data to update
 * @throws Error if update fails
 */
export const updateTransactionInFirestore = async (
  userId: string,
  transactionId: string,
  updates: Partial<Transaction>
): Promise<void> => {
  try {
    const transactionRef = doc(
      db,
      'users',
      userId,
      'transactions',
      transactionId
    );

    const firebaseUpdates: any = {
      ...updates,
      updatedAt: Timestamp.now(),
    };

    // Convert date if it's being updated
    if (updates.date) {
      firebaseUpdates.date = Timestamp.fromDate(new Date(updates.date));
    }

    await updateDoc(transactionRef, firebaseUpdates);

    console.log('[Firestore] Transaction updated:', transactionId);
  } catch (error) {
    console.error('[Firestore] Error updating transaction:', error);
    throw error;
  }
};

/**
 * Deletes a transaction from Firestore
 * 
 * @param userId User's unique identifier
 * @param transactionId Transaction ID to delete
 * @throws Error if deletion fails
 */
export const deleteTransactionFromFirestore = async (
  userId: string,
  transactionId: string
): Promise<void> => {
  try {
    const transactionRef = doc(
      db,
      'users',
      userId,
      'transactions',
      transactionId
    );

    await deleteDoc(transactionRef);

    console.log('[Firestore] Transaction deleted:', transactionId);
  } catch (error) {
    console.error('[Firestore] Error deleting transaction:', error);
    throw error;
  }
};

/**
 * Clears all transactions for a user
 * 
 * WARNING: This operation cannot be undone
 * 
 * @param userId User's unique identifier
 * @throws Error if operation fails
 */
export const clearAllTransactionsFromFirestore = async (
  userId: string
): Promise<void> => {
  try {
    const transactionsRef = collection(db, 'users', userId, 'transactions');
    const querySnapshot = await getDocs(transactionsRef);

    const deletePromises = querySnapshot.docs.map((doc) =>
      deleteDoc(doc.ref)
    );

    await Promise.all(deletePromises);

    console.log('[Firestore] All transactions cleared for user:', userId);
  } catch (error) {
    console.error('[Firestore] Error clearing transactions:', error);
    throw error;
  }
};
