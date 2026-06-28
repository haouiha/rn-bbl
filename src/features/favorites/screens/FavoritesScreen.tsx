import React, { useCallback, useState } from 'react';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styled from 'styled-components/native';
import { EmptyView } from '../../../components/StatusView';
import { ProductCard, type Product } from '../../products';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { useFavoritesList, useFavoritesStore } from '../store';

export function FavoritesScreen() {
  const favorites = useFavoritesList();
  const remove = useFavoritesStore(state => state.remove);
  const [selected, setSelected] = useState<Product | null>(null);

  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
      <Row>
        <CardWrap>
          <ProductCard product={item} onPress={() => setSelected(item)} />
        </CardWrap>
        <RemoveButton onPress={() => remove(item.id)}>
          <RemoveText>Remove</RemoveText>
        </RemoveButton>
      </Row>
    ),
    [remove],
  );

  if (favorites.length === 0) {
    return (
      <EmptyView
        title="No favorites yet"
        subtitle="Tap the heart on a product to save it here."
      />
    );
  }

  return (
    <Screen edges={['bottom']}>
      <FlatList
        data={favorites}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={listContent}
      />
      <ProductDetailModal
        product={selected}
        onClose={() => setSelected(null)}
      />
    </Screen>
  );
}

const Screen = styled(SafeAreaView)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Row = styled.View`
  flex-direction: row;
  align-items: center;
`;

const CardWrap = styled.View`
  flex: 1;
`;

const RemoveButton = styled.TouchableOpacity`
  padding: ${({ theme }) => theme.spacing.sm}px ${({ theme }) => theme.spacing.lg}px;
  margin-right: ${({ theme }) => theme.spacing.lg}px;
`;

const RemoveText = styled.Text`
  color: ${({ theme }) => theme.colors.danger};
  font-weight: 600;
  font-size: ${({ theme }) => theme.fontSize.sm}px;
`;

const listContent = { paddingVertical: 8 };
