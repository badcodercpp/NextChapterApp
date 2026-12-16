import { AppIcon } from '@/components/foundation/AppIcon';
import { AppPressable } from '@/components/foundation/AppPressable';
import { AppText } from '@/components/foundation/AppText';
import { LucideIcon } from 'lucide-react-native';
import React from 'react';

interface CompletionSecondaryActionProps {
  icon: LucideIcon;
  title: string;
  onPress(): void;
}

export function CompletionSecondaryAction({
  icon,
  title,
  onPress,
}: CompletionSecondaryActionProps) {
  return (
    <AppPressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      className="min-w-0 flex-1 flex-row items-center justify-center rounded-full border border-primary-v2/30 px-2.5 py-3"
    >
      <AppIcon icon={icon} size={18} className="text-text-v2" />
      <AppText
        variant="xs"
        numberOfLines={1}
        className="ml-1.5 flex-shrink font-semibold text-text-v2"
      >
        {title}
      </AppText>
    </AppPressable>
  );
}
