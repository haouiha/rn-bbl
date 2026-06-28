import React from 'react';
import styled from 'styled-components/native';
import { Container, Subtitle, Title } from './shared';

interface ErrorViewProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorView({ message, onRetry }: ErrorViewProps) {
  return (
    <Container>
      <Title>Something went wrong</Title>
      {message ? <Subtitle>{message}</Subtitle> : null}
      {onRetry ? (
        <RetryButton onPress={onRetry}>
          <RetryText>Retry</RetryText>
        </RetryButton>
      ) : null}
    </Container>
  );
}

const RetryButton = styled.TouchableOpacity`
  margin-top: ${({ theme }) => theme.spacing.lg}px;
  background-color: ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.sm}px ${({ theme }) => theme.spacing.xxl}px;
  border-radius: ${({ theme }) => theme.radius.sm}px;
`;

const RetryText = styled.Text`
  color: ${({ theme }) => theme.colors.onPrimary};
  font-weight: 600;
  font-size: ${({ theme }) => theme.fontSize.md}px;
`;
