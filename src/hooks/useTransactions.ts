import { useState, useEffect, useCallback } from 'react';
import { Transaction, TransactionFormData, TransactionSummary } from '@/types/transaction';
import { StorageService } from '@/services/storage';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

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

    await StorageService.saveTransaction(transaction);
    await loadTransactions();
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

    await StorageService.saveTransaction(updated);
    await loadTransactions();
  };

  const deleteTransaction = async (id: string): Promise<void> => {
    await StorageService.deleteTransaction(id);
    await loadTransactions();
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
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getSummary,
    refresh: loadTransactions,
  };
};
