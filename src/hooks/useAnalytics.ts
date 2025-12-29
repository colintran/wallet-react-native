import { useMemo } from 'react';
import { Transaction } from '@/types/transaction';

interface MonthlyData {
  month: string;
  income: number;
  expense: number;
}

interface CategoryData {
  category: string;
  amount: number;
  percentage: number;
}

export const useAnalytics = (transactions: Transaction[]) => {
  const monthlyData = useMemo((): MonthlyData[] => {
    const monthlyMap = new Map<string, { income: number; expense: number }>();

    transactions.forEach((transaction) => {
      const date = new Date(transaction.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthLabel = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

      if (!monthlyMap.has(monthKey)) {
        monthlyMap.set(monthKey, { income: 0, expense: 0 });
      }

      const data = monthlyMap.get(monthKey)!;
      if (transaction.type === 'income') {
        data.income += transaction.amount;
      } else {
        data.expense += transaction.amount;
      }
    });

    // Convert to array and sort by month
    return Array.from(monthlyMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([key, data]) => {
        const date = new Date(key + '-01');
        return {
          month: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
          ...data,
        };
      })
      .slice(-6); // Last 6 months
  }, [transactions]);

  const categoryData = useMemo((): CategoryData[] => {
    const categoryMap = new Map<string, number>();
    let totalExpenses = 0;

    transactions.forEach((transaction) => {
      if (transaction.type === 'expense') {
        const current = categoryMap.get(transaction.category) || 0;
        categoryMap.set(transaction.category, current + transaction.amount);
        totalExpenses += transaction.amount;
      }
    });

    return Array.from(categoryMap.entries())
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);

  return {
    monthlyData,
    categoryData,
  };
};
