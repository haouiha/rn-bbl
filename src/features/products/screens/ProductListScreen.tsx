import React, { useCallback } from 'react';
import { FlatList } from 'react-native';
import styled from 'styled-components/native';
import { SearchInput } from '../../../components/SearchInput';
import {
  EmptyView,
  ErrorView,
  LoadingView,
} from '../../../components/StatusView';
import { useSearch } from '../../../hooks/useSearch';
import { useProductsNavigation } from '../../../navigation/hooks';
import { ProductCard } from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';

import type { Product } from '../api';
const getProductText = (product: Product) => product.title;

export function ProductListScreen() {
  const navigation = useProductsNavigation();
  const { data, isLoading, isError, error, refetch, isRefetching } =
    useProducts();
  const { search, setSearch, results } = useSearch(data, getProductText);

  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
      <ProductCard
        product={item}
        onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
      />
    ),
    [navigation],
  );

  if (isLoading) {
    return <LoadingView />;
  }

  if (isError) {
    return (
      <ErrorView
        message={error instanceof Error ? error.message : undefined}
        onRetry={refetch}
      />
    );
  }

  return (
    <Screen>
      <SearchInput
        value={search}
        onChangeText={setSearch}
        placeholder="Search products"
      />
      <FlatList
        data={results}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={listContent}
        onRefresh={refetch}
        refreshing={isRefetching}
        keyboardDismissMode="on-drag"
        ListEmptyComponent={
          <EmptyView
            title="No products found"
            subtitle={search ? `Nothing matches "${search}".` : undefined}
          />
        }
      />
    </Screen>
  );
}

const Screen = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`;

const listContent = { paddingVertical: 8, flexGrow: 1 };
