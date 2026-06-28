import type { RouteProp } from '@react-navigation/native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import styled from 'styled-components/native';
import { ErrorView, LoadingView } from '../../../components/StatusView';
import { ProductDetailView } from '../components/ProductDetailView';
import { useProduct } from '../hooks/useProducts';

export type ProductDetailParams = { id: number };

type Props = {
  route: RouteProp<{ ProductDetail: ProductDetailParams }, 'ProductDetail'>;
};

export function ProductDetailScreen({ route }: Props) {
  const { id } = route.params;
  const { data: product, isLoading, isError, error, refetch } = useProduct(id);

  if (isLoading) {
    return <LoadingView />;
  }

  if (isError || !product) {
    return (
      <ErrorView
        message={error instanceof Error ? error.message : undefined}
        onRetry={refetch}
      />
    );
  }

  return (
    <Screen edges={['bottom']}>
      <ProductDetailView product={product} />
    </Screen>
  );
}

const Screen = styled(SafeAreaView)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`;
