import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, RefreshControl, useWindowDimensions } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { Header } from '@/components/common/Header';
import { SummaryCard, MonthlyBarChart, CategoryPieChart } from '@/components/features/analytics';
import { useTransactions } from '@/hooks/useTransactions';
import { useAnalytics } from '@/hooks/useAnalytics';
import { COLORS, SPACING, TYPOGRAPHY } from '@/theme';

export const AnalyticsScreen: React.FC = () => {
  const isFocused = useIsFocused();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const { transactions, loading, getSummary, refresh } = useTransactions();
  const { monthlyData, categoryData } = useAnalytics(transactions);
  const summary = getSummary();

  useEffect(() => {
    if (isFocused) {
      refresh();
    }
  }, [isFocused, refresh]);

  if (loading) {
    return (
      <View style={styles.container}>
        <Header />
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} />}
      >
        <View style={styles.headerSection}>
          <Text style={styles.pageTitle}>Analytics</Text>
        </View>

        {transactions.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📊</Text>
            <Text style={styles.emptyTitle}>No analytics yet</Text>
            <Text style={styles.emptySubtitle}>
              Add transactions to see your spending insights
            </Text>
          </View>
        ) : (
          <View style={styles.contentContainer}>
            {/* Summary Cards */}
            <View style={[styles.summaryRow, isLandscape && styles.summaryRowLandscape]}>
              <View style={[styles.summaryCard, isLandscape && styles.summaryCardLandscape]}>
                <SummaryCard title="Total Income" amount={summary.totalIncome} type="income" />
              </View>
              <View style={[styles.summaryCard, isLandscape && styles.summaryCardLandscape]}>
                <SummaryCard title="Total Expenses" amount={summary.totalExpense} type="expense" />
              </View>
              <View style={[styles.summaryCard, isLandscape && styles.summaryCardLandscape]}>
                <SummaryCard title="Balance" amount={summary.balance} type="balance" />
              </View>
            </View>

            {/* Monthly Bar Chart */}
            <MonthlyBarChart data={monthlyData} />

            {/* Category Pie Chart */}
            <CategoryPieChart data={categoryData} />
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
  },
  content: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  headerSection: {
    padding: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  pageTitle: {
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
  },
  contentContainer: {
    padding: SPACING.lg,
    paddingTop: 0,
  },
  summaryRow: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
    gap: SPACING.sm,
  },
  summaryCard: {
    flex: 1,
  },
  summaryRowLandscape: {
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  summaryCardLandscape: {
    width: '48%',
    flex: 0,
  },
  emptyContainer: {
    padding: SPACING.xl,
    alignItems: 'center',
    marginTop: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.lg,
  },
  emptyTitle: {
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  emptySubtitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
});
