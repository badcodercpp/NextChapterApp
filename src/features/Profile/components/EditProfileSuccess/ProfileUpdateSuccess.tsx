import { AppAvatar, AppText } from '@/components';

import { View } from 'react-native';
import { selectMe } from '@/state/selectors';
import { toHttpsURL } from '@/utils';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

interface ProfileUpdateSuccessProps {
  title?: string;
  description?: string;
}

export function ProfileUpdateSuccess({
  title,
  description,
}: ProfileUpdateSuccessProps) {
  const { data: me } = useSelector(selectMe);

  const { t } = useTranslation();

  const titleLabel =
    title || t('app.locale.screen.misc.profileUpdatedSuccessfully');
  const descriptionLabel =
    description || t('app.locale.screen.misc.profileUpdateDescription');

  return (
    <View className="items-center pt-2">
      {/* Profile Avatar */}
      <AppAvatar
        size="xl"
        name={me?.displayName ?? ''}
        uri={toHttpsURL(me?.avatarUrl) ?? undefined}
      />

      {/* Title */}
      <AppText
        variant="xl"
        className="
          mt-5
          text-center
          font-semibold
          text-text-v2
        "
      >
        {titleLabel}
      </AppText>

      {/* Description */}
      <AppText
        variant="sm"
        className="
          mt-3
          text-center
          text-text-muted-v2
          leading-6
        "
      >
        {descriptionLabel}
      </AppText>
    </View>
  );
}
