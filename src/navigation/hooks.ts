import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { ProductsStackParamList } from './ProductsStack';

export function useProductsNavigation() {
  return useNavigation<NativeStackNavigationProp<ProductsStackParamList>>();
}
