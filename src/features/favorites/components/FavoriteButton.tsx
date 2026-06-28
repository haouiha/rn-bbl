import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styled, { useTheme } from 'styled-components/native';
import { useFavoritesStore } from '../store';

import type { Product } from '../../products';

interface FavoriteButtonProps {
  product: Product;
}

export function FavoriteButton({ product }: FavoriteButtonProps) {
  const theme = useTheme();
  const isFavorite = useFavoritesStore(state =>
    state.items.some(item => item.id === product.id),
  );
  const toggle = useFavoritesStore(state => state.toggle);
  const tint = isFavorite ? theme.colors.onPrimary : theme.colors.danger;

  return (
    <Button active={isFavorite} onPress={() => toggle(product)}>
      <Icon
        name={isFavorite ? 'heart' : 'heart-outline'}
        size={theme.fontSize.xl}
        color={tint}
      />
      <Label active={isFavorite}>
        {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
      </Label>
    </Button>
  );
}

const Button = styled.TouchableOpacity<{ active: boolean }>`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.radius.md}px;
  border-width: 1.5px;
  border-color: ${({ theme }) => theme.colors.danger};
  padding: ${({ theme }) => theme.spacing.md}px;
  background-color: ${({ theme, active }) =>
    active ? theme.colors.danger : theme.colors.surface};
`;

const Icon = styled(Ionicons)`
  margin-right: ${({ theme }) => theme.spacing.sm}px;
`;

const Label = styled.Text<{ active: boolean }>`
  font-size: ${({ theme }) => theme.fontSize.lg}px;
  font-weight: 600;
  color: ${({ theme, active }) =>
    active ? theme.colors.onPrimary : theme.colors.danger};
`;
