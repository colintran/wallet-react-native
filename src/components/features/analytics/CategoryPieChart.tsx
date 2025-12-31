import React, { useState } from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { PieChart } from 'react-native-gifted-charts';
import { COLORS, SPACING, TYPOGRAPHY, LAYOUT } from '@/theme';
import { EXPENSE_CATEGORIES } from '@/constants';

interface CategoryData {
  category: string;
  amount: number;
  percentage: number;
}

interface CategoryPieChartProps {
  data: CategoryData[];
}

export const CategoryPieChart: React.FC<CategoryPieChartProps> = ({ data }) => {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No spending data available</Text>
      </View>
    );
  }

  // Transform data for react-native-gifted-charts
  const pieData = data.map((item, index) => {
    const categoryInfo = EXPENSE_CATEGORIES.find((c) => c.id === item.category);
    const categoryColor =
      COLORS.categories[item.category as keyof typeof COLORS.categories] || COLORS.secondary;
    const categoryLabel = categoryInfo?.label || item.category;

    return {
      value: item.amount,
      color: categoryColor,
      label: categoryLabel,
      icon: categoryInfo?.icon || '📊',
      percentage: item.percentage,
      focused: focusedIndex === index,
      onPress: () => setFocusedIndex(focusedIndex === index ? null : index),
    };
  });

  // Get focused item for tooltip
  const focusedItem = focusedIndex !== null ? pieData[focusedIndex] : null;

  const chartSize = isLandscape ? 180 : 220;

  return (
    <View style={[styles.container, isLandscape && styles.containerLandscape]}>
      <Text style={styles.title}>Spending by Category</Text>

      <View style={styles.chartContainer}>
        {/* Tooltip */}
        {focusedItem && (
          <View style={styles.tooltip}>
            <Text style={styles.tooltipText}>
              {focusedItem.label}: {focusedItem.percentage.toFixed(1)}%
            </Text>
          </View>
        )}

        {/* Donut Chart */}
        <View style={styles.pieChartWrapper}>
          <PieChart
            data={pieData}
            donut
            radius={chartSize / 2}
            innerRadius={(chartSize / 2) * 0.6}
            centerLabelComponent={() => (
              <View style={styles.centerLabel}>
                <Text style={styles.centerLabelText}>Total</Text>
                <Text style={styles.centerLabelSubtext}>Spending</Text>
              </View>
            )}
            focusOnPress
            toggleFocusOnPress
            sectionAutoFocus
            labelsPosition="outward"
            textColor={COLORS.text.primary}
            textSize={12}
            fontWeight="600"
            showValuesAsLabels={false}
            showText
            showTextBackground={false}
          />
        </View>

        {/* Legend */}
        <View style={styles.legend}>
          {pieData.map((item, index) => (
            <View 
              key={index} 
              style={[
                styles.legendItem,
                item.focused && styles.legendItemFocused
              ]}
            >
              <View style={styles.legendLeft}>
                <View style={[styles.legendDot, { backgroundColor: item.color }]} />
                <Text style={styles.legendIcon}>{item.icon}</Text>
                <Text style={[
                  styles.legendLabel,
                  item.focused && styles.legendLabelFocused
                ]}>
                  {item.label}
                </Text>
              </View>
              <Text style={[
                styles.legendPercentage,
                item.focused && styles.legendPercentageFocused
              ]}>
                {item.text}
              </Text>
            </View>
          ))}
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
  containerLandscape: {
    padding: SPACING.md,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
  },
  chartContainer: {
    gap: SPACING.lg,
  },
  tooltip: {
    alignSelf: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: LAYOUT.borderRadius.md,
    ...LAYOUT.shadow.md,
  },
  tooltipText: {
    color: '#FFFFFF',
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },
  pieChartWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
  },
  centerLabel: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerLabelText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
  },
  centerLabelSubtext: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.text.secondary,
    marginTop: 2,
  },
  legend: {
    gap: SPACING.sm,
  },
  legendItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: LAYOUT.borderRadius.md,
    backgroundColor: 'transparent',
  },
  legendItemFocused: {
    backgroundColor: COLORS.backgroundSecondary,
  },
  legendLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    flex: 1,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendIcon: {
    fontSize: TYPOGRAPHY.fontSize.md,
  },
  legendLabel: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.text.primary,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  legendLabelFocused: {
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.primary,
  },
  legendPercentage: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.text.secondary,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
  },
  legendPercentageFocused: {
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.primary,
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
