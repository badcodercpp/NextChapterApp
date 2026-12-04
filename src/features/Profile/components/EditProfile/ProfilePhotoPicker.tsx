import { AppAvatar, AppPressable, AppText } from '@/components';

import type { AppAvatarPhotoActionsHandle } from '@/components/foundation/AppAvatar/types';
import { View } from 'react-native';
import { selectMe } from '@/state/selectors';
import { toHttpsURL } from '@/utils';
import { useRef } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

interface ProfilePhotoPickerProps {
  title?: string;
  description?: string;
}

export function ProfilePhotoPicker({
  title,
  description,
}: ProfilePhotoPickerProps) {
  const { data: me } = useSelector(selectMe);
  const photoActionsRef = useRef<AppAvatarPhotoActionsHandle>(null);

  const { t } = useTranslation();

  const titleLabel = title || t('app.locale.screen.misc.changePhoto');
  const descriptionLabel =
    description || t('app.locale.screen.misc.supportedFormats');

  return (
    <View className="items-center">
      {/* Profile Image */}
      <View className="items-center justify-center rounded-full border-2 border-primary-v2 p-1">
        <View className="items-center justify-center rounded-full border border-primary-v2/30 p-1">
          <AppAvatar
            size="xl"
            name={me?.displayName ?? ''}
            uri={toHttpsURL(me?.avatarUrl) ?? undefined}
            enablePhotoActions
            photoActionsRef={photoActionsRef}
            className="h-40 w-40"
            accessibilityRole="button"
            accessibilityLabel="Change profile photo"
          />
        </View>
      </View>

      {/* Change Photo */}
      <AppPressable
        accessibilityRole="button"
        accessibilityLabel={title}
        hitSlop={8}
        onPress={() => photoActionsRef.current?.open()}
        className="mt-5"
      >
        <AppText variant="lg" className="font-semibold text-link-v2">
          {titleLabel}
        </AppText>
      </AppPressable>

      {/* Supported Formats */}
      <AppText variant="md" className="mt-1 text-center text-text-muted-v2">
        {descriptionLabel}
      </AppText>
    </View>
  );
}
