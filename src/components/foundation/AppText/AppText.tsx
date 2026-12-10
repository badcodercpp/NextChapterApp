import { AppTextProps } from './types';
import React from 'react';
import { Text } from 'react-native';
import { cn } from '@/utils';
import { variantClassNames } from './variants';

const fontClassMap: Record<string, string> = {
  'font-normal': 'font-app-regular',
  'font-medium': 'font-app-medium',
  'font-semibold': 'font-app-semibold',
  'font-bold': 'font-app-bold',
  'font-extrabold': 'font-app-extrabold',
};

export function AppText({
  children,
  variant = 'xl',
  color = 'text',
  className = 'text-text',
  ...props
}: AppTextProps) {
  const defaultColorClassName = 'text-text';
  const normalizedChildren =
    typeof children === 'string' ? children.replace(/\\n/g, '\n') : children;

  const resolvedClassName = className
    .split(/\s+/)
    .map(cls => fontClassMap[cls] ?? cls)
    .join(' ');

  return (
    <Text
      {...props}
      className={cn(
        variantClassNames[variant],
        color,
        defaultColorClassName,
        resolvedClassName,
      )}
    >
      {normalizedChildren}
    </Text>
  );
}
