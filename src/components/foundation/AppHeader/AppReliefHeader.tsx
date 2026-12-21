import { AppHeader } from '.';
import { AppHeaderProps } from './types';
import React from 'react';
import { useReliefBack } from '@/features/Relief/hooks/useReliefBack';

type AppReliefHeaderProps = Omit<AppHeaderProps, 'onBack'>;

export function AppReliefHeader(props: AppReliefHeaderProps) {
  const { goBack } = useReliefBack();

  return <AppHeader {...props} onBack={goBack} />;
}
