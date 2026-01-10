import { useState, useEffect, useCallback } from 'react';
import { Transaction, TransactionFormData, TransactionSummary } from '@/types/transaction';
import { 
  saveTransactionToFirestore,
  deleteTransactionFromFirestore,
  updateTransactionInFirestore,
  subscribeToTransactions,
} from '@/services/firebase';
import { useAuthContext } from '@/contexts/AuthContext';

export const useTransactions = () => {
  const { userId, isAuthenticated } = useAuthContext();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');

  // Real-time Firebase listener
  useEffect(() => {
    if (!userId || !isAuthenticated) {
      setTransactions([]);
      setLoading(false);
      return;
    }

    console.log('[useTransactions] Setting up real-time listener for user:', userId);
    
    const unsubscribe = subscribeToTransactions(userId, (data: Transaction[]) => {
      setTransactions(data);
      setLoading(false);
      setError(null);
      setSyncStatus('synced');
    });

    return () => {
      console.log('[useTransactions] Cleaning up real-time listener');
      unsubscribe();
    };
  }, [userId, isAuthenticated]);

  const addTransaction = async (formData: TransactionFormData): Promise<void> => {
    const now = new Date().toISOString();
    const transaction: Transaction = {
      id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...formData,
      amount: parseFloat(formData.amount),
      createdAt: now,
      updatedAt: now,
    };

    try {
      if (!userId || !isAuthenticated) {
        throw new Error('User not authenticated');
      }

      setSyncStatus('syncing');
      await saveTransactionToFirestore(userId, transaction);
      setSyncStatus('synced');
      console.log('[useTransactions] Transaction synced to Firebase:', transaction.id);
      // Real-time listener will update state automatically
    } catch (err) {
      console.error('[useTransactions] Error adding transaction:', err);
      setSyncStatus('error');
      throw err;
    }
  };

  const updateTransaction = async (id: string, formData: TransactionFormData): Promise<void> => {
    const existing = transactions.find((t) => t.id === id);
    if (!existing) {
      throw new Error('Transaction not found');
    }

    const updated: Transaction = {
      ...existing,
      ...formData,
      amount: parseFloat(formData.amount),
      updatedAt: new Date().toISOString(),
    };

    try {
      if (!userId || !isAuthenticated) {
        throw new Error('User not authenticated');
      }

      setSyncStatus('syncing');
      await updateTransactionInFirestore(userId, id, updated);
      setSyncStatus('synced');
      console.log('[useTransactions] Transaction updated in Firebase:', id);
      // Real-time listener will update state automatically
    } catch (err) {
      console.error('[useTransactions] Error updating transaction:', err);
      setSyncStatus('error');
      throw err;
    }
  };

  const deleteTransaction = async (id: string): Promise<void> => {
    try {
      if (!userId || !isAuthenticated) {
        throw new Error('User not authenticated');
      }

      setSyncStatus('syncing');
      await deleteTransactionFromFirestore(userId, id);
      setSyncStatus('synced');
      console.log('[useTransactions] Transaction deleted from Firebase:', id);
      // Real-time listener will update state automatically
    } catch (err) {
      console.error('[useTransactions] Error deleting transaction:', err);
      setSyncStatus('error');
      throw err;
    }
  };

  const getSummary = useCallback((): TransactionSummary => {
    const summary = transactions.reduce(
      (acc, transaction) => {
        if (transaction.type === 'income') {
          acc.totalIncome += transaction.amount;
        } else {
          acc.totalExpense += transaction.amount;
        }
        acc.transactionCount++;
        return acc;
      },
      { totalIncome: 0, totalExpense: 0, balance: 0, transactionCount: 0 }
    );

    summary.balance = summary.totalIncome - summary.totalExpense;
    return summary;
  }, [transactions]);

  return {
    transactions,
    loading,
    error,
    syncStatus,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getSummary,
    refresh: () => Promise.resolve(), // No-op: real-time listener handles updates
  };
};
