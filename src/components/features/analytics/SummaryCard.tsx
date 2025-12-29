import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, LAYOUT } from '@/theme';
import { CURRENCY } from '@/constants';

interface SummaryCardProps {
  title: string;
  amount: number;
  type: 'income' | 'expense' | 'balance';
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ title, amount, type }) => {
  const formatAmount = (value: number) => {
    return `${CURRENCY.SYMBOL}${Math.abs(value).toFixed(2)}`;
  };

  const getColor = () => {
    if (type === 'income') return COLORS.income;
    if (type === 'expense') return COLORS.expense;
    return amount >= 0 ? COLORS.income : COLORS.expense;
  };

  const getPrefix = () => {
    // Only show prefix for balance type
    if (type === 'balance') {
      return amount >= 0 ? '+' : '-';
    }
    return '';
  };

  const amountColor = getColor();
  const prefix = getPrefix();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.amount, { color: amountColor }]}>
        {prefix}{formatAmount(amount)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 100,
    backgroundColor: COLORS.background,
    borderRadius: LAYOUT.borderRadius.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...LAYOUT.shadow.sm,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    color: COLORS.text.secondary,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  amount: {
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },
});
