import { useState, useEffect, useCallback } from 'react';
import { Transaction, TransactionFormData, TransactionSummary } from '@/types/transaction';
import { StorageService } from '@/services/storage';
import { 
  saveTransactionToFirestore,
  deleteTransactionFromFirestore,
  updateTransactionInFirestore,
} from '@/services/firebase';
import { useAuthContext } from '@/contexts/AuthContext';

export const useTransactions = () => {
  const { userId, isAuthenticated } = useAuthContext();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');

  const loadTransactions = useCallback(async () => {
    try {
      setLoading(true);
      const data = await StorageService.getAllTransactions();
      // Sort by date descending (newest first)
      const sorted = data.sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setTransactions(sorted);
      setError(null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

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
      // 1. Optimistic update - add to local state immediately
      setTransactions((prev) => [transaction, ...prev]);

      // 2. Save to local storage
      await StorageService.saveTransaction(transaction);

      // 3. Save to Firebase (if authenticated)
      if (userId && isAuthenticated) {
        setSyncStatus('syncing');
        await saveTransactionToFirestore(userId, transaction);
        setSyncStatus('synced');
        console.log('[useTransactions] Transaction synced to Firebase:', transaction.id);
      }
    } catch (err) {
      console.error('[useTransactions] Error adding transaction:', err);
      
      // Rollback optimistic update on error
      setTransactions((prev) => prev.filter((t) => t.id !== transaction.id));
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

    // Store previous state for rollback
    const previousTransactions = [...transactions];

    try {
      // 1. Optimistic update - update local state immediately
      setTransactions((prev) =>
        prev.map((t) => (t.id === id ? updated : t))
      );

      // 2. Save to local storage
      await StorageService.saveTransaction(updated);

      // 3. Update in Firebase (if authenticated)
      if (userId && isAuthenticated) {
        setSyncStatus('syncing');
        await updateTransactionInFirestore(userId, id, updated);
        setSyncStatus('synced');
        console.log('[useTransactions] Transaction updated in Firebase:', id);
      }
    } catch (err) {
      console.error('[useTransactions] Error updating transaction:', err);
      
      // Rollback on error
      setTransactions(previousTransactions);
      setSyncStatus('error');
      
      throw err;
    }
  };

  const deleteTransaction = async (id: string): Promise<void> => {
    // Store for potential rollback
    const deletedTransaction = transactions.find((t) => t.id === id);

    try {
      // 1. Optimistic update - remove from local state immediately
      setTransactions((prev) => prev.filter((t) => t.id !== id));

      // 2. Delete from local storage
      await StorageService.deleteTransaction(id);

      // 3. Delete from Firebase (if authenticated)
      if (userId && isAuthenticated) {
        setSyncStatus('syncing');
        await deleteTransactionFromFirestore(userId, id);
        setSyncStatus('synced');
        console.log('[useTransactions] Transaction deleted from Firebase:', id);
      }
    } catch (err) {
      console.error('[useTransactions] Error deleting transaction:', err);
      
      // Rollback on error - restore deleted transaction
      if (deletedTransaction) {
        setTransactions((prev) => [deletedTransaction, ...prev]);
      }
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
    refresh: loadTransactions,
  };
};
