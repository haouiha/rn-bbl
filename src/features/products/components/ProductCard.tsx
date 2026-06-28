import React from 'react';
import styled from 'styled-components/native';
import { Price } from '../../../components/Price';
import type { Product } from '../api';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <Card onPress={onPress} activeOpacity={0.7}>
      <Thumbnail source={{ uri: product.image }} resizeMode="contain" />
      <Info>
        <ProductTitle numberOfLines={2}>{product.title}</ProductTitle>
        <Price value={product.price} />
      </Info>
    </Card>
  );
}

const Card = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.md}px;
  padding: ${({ theme }) => theme.spacing.md}px;
  margin: ${({ theme }) => theme.spacing.xs}px ${({ theme }) => theme.spacing.lg}px;
`;

const Thumbnail = styled.Image`
  width: 64px;
  height: 64px;
  border-radius: ${({ theme }) => theme.radius.sm}px;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Info = styled.View`
  flex: 1;
  margin-left: ${({ theme }) => theme.spacing.md}px;
  justify-content: center;
`;

const ProductTitle = styled.Text`
  font-size: ${({ theme }) => theme.fontSize.md}px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.xs}px;
`;
