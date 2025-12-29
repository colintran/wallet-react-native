import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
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

  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No spending data available</Text>
      </View>
    );
  }

  const size = isLandscape ? 150 : 200;
  const radius = size / 2;
  const strokeWidth = 40;
  const innerRadius = radius - strokeWidth;
  const circumference = 2 * Math.PI * (radius - strokeWidth / 2);

  // Calculate angles and positions for pie slices
  let currentAngle = -90; // Start from top

  const slices = data.map((item) => {
    const categoryInfo = EXPENSE_CATEGORIES.find((c) => c.id === item.category);
    const categoryColor =
      COLORS.categories[item.category as keyof typeof COLORS.categories] || COLORS.secondary;

    const sliceAngle = (item.percentage / 100) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sliceAngle;

    currentAngle += sliceAngle;

    return {
      ...item,
      color: categoryColor,
      label: categoryInfo?.label || item.category,
      icon: categoryInfo?.icon || '📊',
      startAngle,
      endAngle,
    };
  });

  // Simplified pie chart using basic shapes
  return (
    <View style={[styles.container, isLandscape && styles.containerLandscape]}>
      <Text style={styles.title}>Spending by Category</Text>

      <View style={styles.chartContainer}>
        {/* Pie chart visualization using colored bars (simplified) */}
        <View style={styles.pieContainer}>
          {slices.map((slice, index) => (
            <View
              key={index}
              style={[
                styles.pieSlice,
                {
                  backgroundColor: slice.color,
                  width: `${slice.percentage}%`,
                },
              ]}
            />
          ))}
        </View>

        {/* Legend */}
        <View style={styles.legend}>
          {slices.map((slice, index) => (
            <View key={index} style={styles.legendItem}>
              <View style={styles.legendLeft}>
                <View style={[styles.legendDot, { backgroundColor: slice.color }]} />
                <Text style={styles.legendIcon}>{slice.icon}</Text>
                <Text style={styles.legendLabel}>{slice.label}</Text>
              </View>
              <Text style={styles.legendPercentage}>{slice.percentage.toFixed(1)}%</Text>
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
  pieContainer: {
    flexDirection: 'row',
    height: 40,
    borderRadius: LAYOUT.borderRadius.md,
    overflow: 'hidden',
  },
  pieSlice: {
    height: '100%',
  },
  legend: {
    gap: SPACING.sm,
  },
  legendItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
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
  legendPercentage: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.text.secondary,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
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
