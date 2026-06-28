import React from 'react';
import { Container, Subtitle, Title } from './shared';

interface EmptyViewProps {
  title: string;
  subtitle?: string;
}

export function EmptyView({ title, subtitle }: EmptyViewProps) {
  return (
    <Container>
      <Title>{title}</Title>
      {subtitle ? <Subtitle>{subtitle}</Subtitle> : null}
    </Container>
  );
}
