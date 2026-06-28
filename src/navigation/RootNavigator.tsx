import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { NavigatorScreenParams } from '@react-navigation/native';
import React from 'react';
import { useTheme } from 'styled-components/native';
import { TabBarIcon } from '../components/TabBarIcon';
import { FavoritesStack, type FavoritesStackParamList } from './FavoritesStack';
import { ProductsStack, type ProductsStackParamList } from './ProductsStack';

export type RootTabParamList = {
  ProductsTab: NavigatorScreenParams<ProductsStackParamList>;
  FavoritesTab: NavigatorScreenParams<FavoritesStackParamList>;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const renderProductsIcon = ({ color }: { color: string }) => (
  <TabBarIcon name="bag-outline" color={color} />
);

const renderFavoritesIcon = ({ color }: { color: string }) => (
  <TabBarIcon name="heart-outline" color={color} />
);

export function RootNavigator() {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
      }}
    >
      <Tab.Screen
        name="ProductsTab"
        component={ProductsStack}
        options={{
          title: 'Products',
          tabBarIcon: renderProductsIcon,
        }}
      />
      <Tab.Screen
        name="FavoritesTab"
        component={FavoritesStack}
        options={{
          title: 'Favorites',
          tabBarIcon: renderFavoritesIcon,
        }}
      />
    </Tab.Navigator>
  );
}
