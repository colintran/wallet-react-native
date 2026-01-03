import React from 'react';
import { View, Text, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';
import { VictoryChart, VictoryBar, VictoryGroup, VictoryAxis, VictoryTooltip, VictoryTheme } from 'victory-native';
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
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No data available</Text>
      </View>
    );
  }

  // Transform data for Victory
  const incomeData = data.map((item, index) => ({
    x: item.month,
    y: item.income,
    label: `Income: €${item.income.toFixed(0)}`,
  }));

  const expenseData = data.map((item, index) => ({
    x: item.month,
    y: item.expense,
    label: `Expense: €${item.expense.toFixed(0)}`,
  }));

  const chartWidth = Math.max(width - 40, data.length * 80);
  const chartHeight = isLandscape ? 200 : 250;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Monthly Income vs Expenses</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollView}>
        <VictoryChart
          width={chartWidth}
          height={chartHeight}
          domainPadding={{ x: 30 }}
          theme={VictoryTheme.material}
          padding={{ top: 30, bottom: 50, left: 60, right: 30 }}
        >
          <VictoryAxis
            style={{
              axis: { stroke: COLORS.border },
              tickLabels: { 
                fontSize: 10, 
                fill: COLORS.text.secondary,
                angle: data.length > 6 ? -45 : 0,
                textAnchor: data.length > 6 ? 'end' : 'middle',
              },
              grid: { stroke: COLORS.border, strokeOpacity: 0.3 },
            }}
          />
          <VictoryAxis
            dependentAxis
            style={{
              axis: { stroke: COLORS.border },
              tickLabels: { fontSize: 10, fill: COLORS.text.secondary },
              grid: { stroke: COLORS.border, strokeOpacity: 0.3 },
            }}
            tickFormat={(tick) => `€${tick}`}
          />
          <VictoryGroup offset={30} colorScale={[COLORS.income, COLORS.expense]}>
            <VictoryBar
              data={incomeData}
              style={{
                data: { 
                  fill: COLORS.income,
                  strokeWidth: 0,
                },
              }}
              cornerRadius={{ top: 4 }}
              barWidth={30}
              labels={({ datum }) => datum.label}
              labelComponent={
                <VictoryTooltip
                  flyoutStyle={{
                    stroke: COLORS.income,
                    strokeWidth: 1,
                    fill: COLORS.text.primary,
                  }}
                  style={{
                    fontSize: 10,
                    fill: COLORS.text.inverse,
                    fontWeight: '600',
                  }}
                  centerOffset={{ x: 0, y: -10 }}
                  pointerLength={5}
                  cornerRadius={4}
                  flyoutPadding={{ top: 5, bottom: 5, left: 8, right: 8 }}
                />
              }
            />
            <VictoryBar
              data={expenseData}
              style={{
                data: { 
                  fill: COLORS.expense,
                  strokeWidth: 0,
                },
              }}
              cornerRadius={{ top: 4 }}
              barWidth={30}
              labels={({ datum }) => datum.label}
              labelComponent={
                <VictoryTooltip
                  flyoutStyle={{
                    stroke: COLORS.expense,
                    strokeWidth: 1,
                    fill: COLORS.text.primary,
                  }}
                  style={{
                    fontSize: 10,
                    fill: COLORS.text.inverse,
                    fontWeight: '600',
                  }}
                  centerOffset={{ x: 0, y: -10 }}
                  pointerLength={5}
                  cornerRadius={4}
                  flyoutPadding={{ top: 5, bottom: 5, left: 8, right: 8 }}
                />
              }
            />
          </VictoryGroup>
        </VictoryChart>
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
