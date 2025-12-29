import React from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, LAYOUT } from '@/theme';

interface MonthlyData {
  month: string;
  income: number;
  expense: number;
}

interface MonthlyBarChartProps {
  data: MonthlyData[];
}

export const MonthlyBarChart: React.FC<MonthlyBarChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No data available</Text>
      </View>
    );
  }

  // Find max value for scaling
  const maxValue = Math.max(
    ...data.flatMap((item) => [item.income, item.expense])
  );

  const chartHeight = 200;
  const barWidth = 30;
  const gapBetweenBars = 8;
  const groupGap = 24;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Monthly Income vs Expenses</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollView}>
        <View style={styles.chartContainer}>
          {/* Y-axis labels */}
          <View style={styles.yAxisContainer}>
            {[maxValue, maxValue * 0.75, maxValue * 0.5, maxValue * 0.25, 0].map((value, index) => (
              <Text key={index} style={styles.yAxisLabel}>
                ${value.toFixed(0)}
              </Text>
            ))}
          </View>

          {/* Chart area */}
          <View style={styles.chartArea}>
            {/* Grid lines */}
            <View style={styles.gridLines}>
              {[0, 1, 2, 3, 4].map((index) => (
                <View key={index} style={styles.gridLine} />
              ))}
            </View>

            {/* Bars */}
            <View style={styles.barsContainer}>
              {data.map((item, index) => {
                const incomeHeight = maxValue > 0 ? (item.income / maxValue) * chartHeight : 0;
                const expenseHeight = maxValue > 0 ? (item.expense / maxValue) * chartHeight : 0;

                return (
                  <View key={index} style={styles.barGroup}>
                    <View style={styles.barsWrapper}>
                      {/* Income bar */}
                      <View style={styles.barContainer}>
                        <View
                          style={[
                            styles.bar,
                            styles.incomeBar,
                            {
                              height: incomeHeight,
                              width: barWidth,
                            },
                          ]}
                        />
                      </View>

                      {/* Expense bar */}
                      <View style={[styles.barContainer, { marginLeft: gapBetweenBars }]}>
                        <View
                          style={[
                            styles.bar,
                            styles.expenseBar,
                            {
                              height: expenseHeight,
                              width: barWidth,
                            },
                          ]}
                        />
                      </View>
                    </View>

                    {/* Month label */}
                    <Text style={styles.monthLabel}>{item.month}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.income }]} />
          <Text style={styles.legendText}>Income</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.expense }]} />
          <Text style={styles.legendText}>Expenses</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    borderRadius: LAYOUT.borderRadius.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    ...LAYOUT.shadow.sm,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
  },
  scrollView: {
    marginBottom: SPACING.md,
  },
  chartContainer: {
    flexDirection: 'row',
    paddingVertical: SPACING.md,
  },
  yAxisContainer: {
    justifyContent: 'space-between',
    height: 200,
    marginRight: SPACING.sm,
  },
  yAxisLabel: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.text.secondary,
  },
  chartArea: {
    position: 'relative',
  },
  gridLines: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 200,
    justifyContent: 'space-between',
  },
  gridLine: {
    height: 1,
    backgroundColor: COLORS.border,
    opacity: 0.3,
  },
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 200,
    gap: 24,
  },
  barGroup: {
    alignItems: 'center',
  },
  barsWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 200,
  },
  barContainer: {
    justifyContent: 'flex-end',
    height: 200,
  },
  bar: {
    borderRadius: 4,
  },
  incomeBar: {
    backgroundColor: COLORS.income,
  },
  expenseBar: {
    backgroundColor: COLORS.expense,
  },
  monthLabel: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.text.secondary,
    marginTop: SPACING.xs,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.text.secondary,
  },
  emptyContainer: {
    backgroundColor: COLORS.background,
    borderRadius: LAYOUT.borderRadius.lg,
    padding: SPACING.xl,
    alignItems: 'center',
    ...LAYOUT.shadow.sm,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.text.secondary,
  },
});
