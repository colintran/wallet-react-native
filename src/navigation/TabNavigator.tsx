import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TransactionsScreen } from '@/screens/TransactionsScreen';
import { AnalyticsScreen } from '@/screens/AnalyticsScreen';
import { COLORS } from '@/theme';

const Tab = createBottomTabNavigator();

export const TabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.text.secondary,
        tabBarStyle: {
          borderTopColor: COLORS.border,
          backgroundColor: COLORS.background,
        },
      }}
    >
      <Tab.Screen
        name="Transactions"
        component={TransactionsScreen}
        options={{
          tabBarLabel: 'Transactions',
          tabBarIcon: () => null,
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={AnalyticsScreen}
        options={{
          tabBarLabel: 'Analytics',
          tabBarIcon: () => null,
        }}
      />
    </Tab.Navigator>
  );
};
