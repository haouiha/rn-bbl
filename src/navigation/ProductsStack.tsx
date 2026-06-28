import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import {
  ProductDetailScreen,
  type ProductDetailParams,
} from '../features/products/screens/ProductDetailScreen';
import { ProductListScreen } from '../features/products/screens/ProductListScreen';

export type ProductsStackParamList = {
  ProductList: undefined;
  ProductDetail: ProductDetailParams;
};

const Stack = createNativeStackNavigator<ProductsStackParamList>();

export function ProductsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ProductList"
        component={ProductListScreen}
        options={{ title: 'Products' }}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: 'Product Detail' }}
      />
    </Stack.Navigator>
  );
}
