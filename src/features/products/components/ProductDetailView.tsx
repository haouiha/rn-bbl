import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styled, { useTheme } from 'styled-components/native';
import { Price } from '../../../components/Price';
import { FavoriteButton } from '../../favorites';
import type { Product } from '../api';

interface ProductDetailViewProps {
  product: Product;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const theme = useTheme();
  return (
    <Content>
      <Hero source={{ uri: product.image }} resizeMode="contain" />
      <Title>{product.title}</Title>
      <Row>
        <Price value={product.price} style={bigPrice} />
        <Rating>
          <Ionicons
            name="star"
            size={theme.fontSize.md}
            color={theme.colors.warning}
          />
          <RatingText>
            {product.rating.rate} ({product.rating.count})
          </RatingText>
        </Rating>
      </Row>
      <Category>{product.category}</Category>
      <Description>{product.description}</Description>
      <FavoriteButton product={product} />
    </Content>
  );
}

const Content = styled.ScrollView.attrs(({ theme }) => ({
  contentContainerStyle: { padding: theme.spacing.xl },
}))``;

const Hero = styled.Image`
  width: 100%;
  height: 240px;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.md}px;
  margin-bottom: ${({ theme }) => theme.spacing.xl}px;
`;

const Title = styled.Text`
  font-size: ${({ theme }) => theme.fontSize.xl}px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.md}px;
`;

const Row = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing.md}px;
`;

const Rating = styled.View`
  flex-direction: row;
  align-items: center;
`;

const RatingText = styled.Text`
  font-size: ${({ theme }) => theme.fontSize.md}px;
  color: ${({ theme }) => theme.colors.warning};
  font-weight: 600;
`;

const Category = styled.Text`
  font-size: ${({ theme }) => theme.fontSize.sm}px;
  color: ${({ theme }) => theme.colors.textMuted};
  text-transform: capitalize;
  margin-bottom: ${({ theme }) => theme.spacing.lg}px;
`;

const Description = styled.Text`
  font-size: ${({ theme }) => theme.fontSize.md}px;
  line-height: 22px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.xxl}px;
`;

const bigPrice = { fontSize: 22 };
