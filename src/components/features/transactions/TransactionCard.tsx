import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, LAYOUT } from '@/theme';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES, CURRENCY } from '@/constants';

interface TransactionCardProps {
  transaction: any;
  onEdit: () => void;
  onDelete: () => void;
}

export const TransactionCard: React.FC<TransactionCardProps> = ({
  transaction,
  onEdit,
  onDelete,
}) => {
  const categories = transaction.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  const categoryInfo = categories.find((c) => c.id === transaction.category);
  
  const categoryColor =
    COLORS.categories[transaction.category as keyof typeof COLORS.categories] || COLORS.secondary;
  
  const isIncome = transaction.type === 'income';
  const amountColor = isIncome ? COLORS.income : COLORS.expense;
  const amountPrefix = isIncome ? '+' : '-';
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatAmount = (amount: number) => {
    return `${CURRENCY.SYMBOL}${amount.toFixed(2)}`;
  };

  const handleDelete = () => {
    if (Platform.OS === 'web') {
      // @ts-ignore - window exists on web platform
      const confirmed = window.confirm('Are you sure you want to delete this transaction?');
      if (confirmed) {
        onDelete();
      }
    } else {
      Alert.alert(
        'Delete Transaction',
        'Are you sure you want to delete this transaction?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', style: 'destructive', onPress: onDelete },
        ]
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Left side with colored dot and info */}
        <View style={styles.leftSection}>
          <View style={[styles.colorDot, { backgroundColor: categoryColor }]} />
          <View style={styles.info}>
            <Text style={styles.description}>{transaction.description}</Text>
            <Text style={styles.meta}>
              {categoryInfo?.label || transaction.category} • {formatDate(transaction.date)}
            </Text>
          </View>
        </View>

        {/* Right side with amount and actions */}
        <View style={styles.rightSection}>
          <Text style={[styles.amount, { color: amountColor }]}>
            {amountPrefix}{formatAmount(transaction.amount)}
          </Text>
          <View style={styles.actions}>
            <TouchableOpacity style={styles.actionButton} onPress={onEdit}>
              <Text style={styles.actionButtonText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={handleDelete}>
              <Text style={[styles.actionButtonText, styles.deleteText]}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    borderRadius: LAYOUT.borderRadius.lg,
    marginBottom: SPACING.md,
    ...LAYOUT.shadow.sm,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: SPACING.md,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  info: {
    flex: 1,
  },
  description: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
  },
  meta: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.text.secondary,
  },
  rightSection: {
    alignItems: 'flex-end',
    gap: SPACING.sm,
  },
  amount: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  actionButton: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
  },
  actionButtonText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    color: COLORS.primary,
  },
  deleteText: {
    color: COLORS.danger,
  },
});
