import { AppIcon, AppText } from '@/components';

import { Headphones } from 'lucide-react-native';
import React from 'react';
import { View } from 'react-native';
import { cn } from '@/utils';
import { useTranslation } from 'react-i18next';

interface MeditationToneNoteProps {
  className?: string;
}

export function MeditationToneNote({ className }: MeditationToneNoteProps) {
  const { t } = useTranslation();
  return (
    <View
      accessibilityRole="text"
      className={cn(
        'flex-row items-center self-center rounded-full bg-primary-v2/10 px-3 py-1.5',
        className,
      )}
    >
      <AppIcon icon={Headphones} size={14} className="text-link-v2" />
      <AppText variant="xs" className="ml-1.5 text-text-muted-v2">
        {t('app.locale.meditation.placeholderAudioNotice')}
      </AppText>
    </View>
  );
}
