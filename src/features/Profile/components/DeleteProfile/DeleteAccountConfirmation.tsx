import { AlertTriangle, X } from 'lucide-react-native';
import { AppCard, AppIcon, AppText } from '@/components';
import { Image, View } from 'react-native';

import { useTranslation } from 'react-i18next';

interface DeleteAccountConfirmationProps {
  name: string;
  email: string;
  memberSince?: string;
  avatarUri?: string;
}

export function DeleteAccountConfirmation({
  name,
  email,
  memberSince,
  avatarUri,
}: DeleteAccountConfirmationProps) {
  const { t } = useTranslation();

  return (
    <View className="flex-1 bg-background-v2 px-0">
      {/* Warning Icon */}
      <View className="mt-4 items-center">
        <View className="relative h-[132px] w-[132px] items-center justify-center rounded-[38px] border border-red-400/40 bg-red-400/[0.05]">
          {/* Decorative dots */}
          <View className="absolute right-[13px] top-[13px] h-2.5 w-2.5 rounded-full bg-red-400/60" />

          <View className="absolute bottom-[13px] left-[13px] h-3.5 w-3.5 rounded-full bg-red-400/30" />

          <AppIcon
            icon={AlertTriangle}
            size={52}
            className="text-red-400"
            strokeWidth={1.8}
          />
        </View>
      </View>

      {/* Title */}
      <AppText
        variant="xl"
        className="mt-4 text-center font-semibold text-text-v2"
      >
        {t('app.locale.screen.misc.areYouSure')}
      </AppText>

      {/* Description */}
      <AppText
        variant="lg"
        className="mt-4 text-center leading-8 text-text-muted-v2"
      >
        {t('app.locale.screen.misc.deletionWarning')}
      </AppText>

      {/* Account Card */}
      <AppCard
        className="
          mt-4
          rounded-[24px]
          border
          border-border-v2
          bg-surface-v2/60
          py-4
        "
      >
        <View className="flex-1 flex-row items-center">
          {/* Avatar */}
          <View className="mr-5 h-[50px] w-[50px] overflow-hidden rounded-full border border-red-400/50">
            {avatarUri ? (
              <Image
                source={{ uri: avatarUri }}
                className="h-full w-full"
                resizeMode="cover"
              />
            ) : (
              <View className="h-full w-full items-center justify-center bg-primary-v2/10">
                <AppText
                  variant="xl"
                  className="font-semibold text-text-muted-v2"
                >
                  {name.charAt(0).toUpperCase()}
                </AppText>
              </View>
            )}
          </View>

          {/* Account Details */}
          <View className="flex-1">
            <AppText
              variant="lg"
              className="font-semibold text-text-v2"
              numberOfLines={1}
            >
              {name}
            </AppText>

            <AppText
              variant="sm"
              className="mt-1 text-text-muted-v2"
              numberOfLines={1}
            >
              {email}
            </AppText>

            {memberSince && (
              <AppText variant="xs" className="mt-0.5 text-text-muted-v2">
                {t('app.locale.screen.misc.memberSince')} {memberSince}
              </AppText>
            )}
          </View>

          {/* Marks the account as the one being removed; not a control. */}
          <View
            accessible={false}
            className="
              ml-4
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              border
              border-red-400/40
              bg-red-400/[0.05]
            "
          >
            <AppIcon
              icon={X}
              size={20}
              className="text-red-400"
              strokeWidth={2.8}
            />
          </View>
        </View>
      </AppCard>
    </View>
  );
}
