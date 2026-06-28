import React from 'react';
import styled from 'styled-components/native';

import type { StyleProp, TextStyle } from 'react-native';

interface PriceProps {
  value: number;
  style?: StyleProp<TextStyle>;
}

export function Price({ value, style }: PriceProps) {
  return <PriceText style={style}>{value.toFixed(2)}</PriceText>;
}

const PriceText = styled.Text`
  font-size: ${({ theme }) => theme.fontSize.lg}px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;
