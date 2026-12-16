import { Switch, View } from 'react-native';

import { AppIcon } from '../AppIcon';
import { AppText } from '../AppText';
import { LucideIcon } from 'lucide-react-native';
import React from 'react';
import { cn } from '@/utils';

interface AppToggleRowProps {
  icon?: LucideIcon;
  label: string;
  description?: string;
  value: boolean;
  onValueChange(value: boolean): void;
  disabled?: boolean;
  className?: string;
}

export function AppToggleRow({
  icon,
  label,
  description,
  value,
  onValueChange,
  disabled = false,
  className,
}: AppToggleRowProps) {
  return (
    <View
      className={cn(
        'flex-row items-center rounded-[20px] border border-primary-v2/20 bg-background-v2 px-4 py-3.5',
        disabled && 'opacity-50',
        className,
      )}
    >
      {icon && (
        <View className="mr-3 h-10 w-10 items-center justify-center rounded-[14px] bg-primary-v2/15">
          <AppIcon icon={icon} size={20} className="text-link-v2" />
        </View>
      )}
      <View className="flex-1 pr-3">
        <AppText variant="md" className="font-semibold text-text-v2">
          {label}
        </AppText>
        {!!description && (
          <AppText variant="xs" className="mt-0.5 leading-4 text-text-muted-v2">
            {description}
          </AppText>
        )}
      </View>
      <Switch
        accessibilityLabel={label}
        value={value}
        disabled={disabled}
        onValueChange={onValueChange}
        trackColorOnClassName="accent-primary-v2"
        trackColorOffClassName="accent-border-v2"
        thumbColorClassName="accent-switch-thumb"
      />
    </View>
  );
}
