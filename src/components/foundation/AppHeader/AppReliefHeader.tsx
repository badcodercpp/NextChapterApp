import { AppHeader } from '.';
import { AppHeaderProps } from './types';
import type { NativeStackHeaderProps } from '@react-navigation/native-stack';
import React from 'react';
import { useReliefBack } from '@/features/Relief/hooks/useReliefBack';

type AppReliefHeaderProps = NativeStackHeaderProps &
  Omit<AppHeaderProps, 'onBack'>;

export function AppReliefHeader(props: AppReliefHeaderProps) {
  const { goBack } = useReliefBack(props.navigation);

  return <AppHeader {...props} onBack={goBack} />;
}
