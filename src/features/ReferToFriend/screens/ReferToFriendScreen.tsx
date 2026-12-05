import {
  AppButton,
  AppIcon,
  AppLoadingModal,
  AppPatternArtwork,
  AppPressable,
  AppScreen,
  AppText,
} from '@/components';
import {
  ChevronRight,
  Copy,
  Gift,
  Link2,
  Share2,
  Sparkles,
  Star,
  Ticket,
  UserPlus,
  Users,
} from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { APP_DISPLAY_NAME } from '@env';
import LinearGradient from 'react-native-linear-gradient';
import { useReferToFriend } from '../hooks/useReferToFriend';
import { useTranslation } from 'react-i18next';

function CopyButton({
  label,
  handleShare,
}: {
  label: string;
  handleShare: () => void;
}) {
  return (
    <AppPressable
      accessibilityRole="button"
      accessibilityLabel={label}
      className="h-10 w-10 items-center justify-center rounded-xl bg-primary-v2/30"
      onPress={handleShare}
    >
      <AppIcon icon={Copy} size={18} className="text-text-v2" />
    </AppPressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: 80,
    height: 80,
    borderRadius: 24,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export function ReferToFriendScreen() {
  const { t } = useTranslation();
  const {
    isPending,
    navigation,
    heroColors,
    handleInvite,
    referralLink,
    referralCode,
    copyToClipboard,
  } = useReferToFriend();

  const STEPS = [
    {
      id: 'share',
      icon: Link2,
      title: t('app.locale.screen.misc.share'),
      subtitle: t('app.locale.screen.misc.sendYourReferralLinkOrCode'),
    },
    {
      id: 'join',
      icon: Users,
      title: t('app.locale.screen.misc.theyJoin'),
      subtitle: t('app.locale.screen.misc.theyJoinSubtitle'),
    },
    {
      id: 'grow',
      icon: Star,
      title: t('app.locale.screen.misc.youBothEarn'),
      subtitle: t('app.locale.screen.misc.theyFinishFirstDailySession'),
    },
  ];

  return (
    <AppScreen
      scroll
      safeArea={false}
      safeTop={false}
      className="bg-background-v2"
      contentClassName="grow bg-background-v2 px-4 pb-16 pt-4"
    >
      <View className="flex-row items-center">
        <View className="flex-1 pr-3">
          <AppText variant="sm" className="font-semibold text-primary-v2">
            {APP_DISPLAY_NAME}
          </AppText>
          <AppText variant="3xl" className="mt-1 font-bold text-text-v2">
            {t('app.locale.screen.misc.referAFriend')}
          </AppText>
          <AppText variant="sm" className="mt-2 text-text-muted-v2">
            {t('app.locale.screen.misc.inviteYourFriendsTo').replaceAll(
              '{APP_DISPLAY_NAME}',
              APP_DISPLAY_NAME,
            )}{' '}
            {t('app.locale.screen.misc.andSupportEachOthersWellnessJourney')}
          </AppText>
        </View>
        <View className="h-28 w-28 items-center justify-center">
          <View className="absolute h-28 w-28 rounded-full bg-primary-v2/25" />
          <View style={styles.tile}>
            <LinearGradient
              colors={heroColors}
              style={StyleSheet.absoluteFill}
            />
            <AppIcon icon={UserPlus} size={40} className="text-on-primary-v2" />
          </View>
          <View className="absolute right-1 top-2">
            <AppIcon icon={Sparkles} size={16} className="text-primary-v2" />
          </View>
        </View>
      </View>

      <View className="mt-6 flex-row overflow-hidden rounded-3xl border border-primary-v2/25 bg-primary-v2/10 py-4">
        <AppPatternArtwork variant="waves" className="h-2/3 w-full" />
        {STEPS.map((step, index) => (
          <View
            key={step.id}
            className={
              index > 0
                ? 'flex-1 items-center border-l border-border-v2 px-2'
                : 'flex-1 items-center px-2'
            }
          >
            <AppIcon icon={step.icon} size={26} className="text-primary-v2" />
            <AppText
              variant="sm"
              className="mt-2 text-center font-semibold text-text-v2"
            >
              {step.title}
            </AppText>
            <AppText
              variant="xs"
              className="mt-1 text-center text-text-muted-v2"
            >
              {step.subtitle}
            </AppText>
          </View>
        ))}
      </View>

      <View className="mt-4 overflow-hidden rounded-3xl border border-primary-v2/25 bg-primary-v2/10 p-4">
        <AppPatternArtwork
          variant="grid"
          className="bottom-auto top-0 h-28 w-2/5"
          icon={Link2}
          iconClassName="bottom-auto top-1 right-3"
        />
        <AppText variant="xl" className="font-bold text-text-v2">
          {t('app.locale.screen.misc.yourReferralLink')}
        </AppText>
        <AppText variant="sm" className="mt-1 text-text-muted-v2">
          {t('app.locale.screen.misc.shareThisLinkOrCodeWithYourFriends')}
        </AppText>

        <View className="mt-4 flex-row items-center rounded-2xl border border-border-v2 bg-input-v2 p-2 pl-3">
          <AppIcon icon={Link2} size={20} className="text-primary-v2" />
          <AppText
            variant="sm"
            numberOfLines={1}
            className="mx-3 flex-1 text-text-v2"
          >
            {referralLink}
          </AppText>
          <CopyButton
            label={t('app.locale.screen.misc.copyReferralLink')}
            handleShare={() => copyToClipboard(referralLink)}
          />
        </View>

        <View className="my-4 flex-row items-center">
          <View className="h-px flex-1 bg-border-v2" />
          <AppText variant="sm" className="mx-3 text-text-muted-v2">
            {t('app.locale.screen.misc.or')}
          </AppText>
          <View className="h-px flex-1 bg-border-v2" />
        </View>

        <View className="flex-row items-center rounded-2xl border border-border-v2 bg-input-v2 p-2 pl-3">
          <AppIcon icon={Ticket} size={22} className="text-primary-v2" />
          <View className="mx-3 flex-1">
            <AppText variant="xs" className="text-text-muted-v2">
              {t('app.locale.screen.misc.referralCode')}
            </AppText>
            <AppText variant="lg" className="font-bold text-text-v2">
              {referralCode}
            </AppText>
          </View>
          <CopyButton
            label={t('app.locale.screen.misc.copyReferralCode')}
            handleShare={() => copyToClipboard(referralCode)}
          />
        </View>
      </View>

      <View className="mt-4">
        <AppButton
          title={t('app.locale.screen.misc.inviteFriends')}
          size="lg"
          fullWidth
          leftIcon={Share2}
          onPress={handleInvite}
        />
      </View>

      <AppPressable
        accessibilityRole="button"
        accessibilityLabel="Referral Rewards"
        onPress={() => navigation.navigate('ReferralRewards')}
        className="mt-4 flex-row items-center overflow-hidden rounded-3xl border border-primary-v2/25 bg-primary-v2/10 p-4"
      >
        <AppPatternArtwork
          variant="sparkles"
          className="w-2/5"
          icon={Gift}
          iconClassName="right-12"
        />
        <View className="h-12 w-12 items-center justify-center rounded-xl bg-primary-v2/20">
          <AppIcon icon={Gift} size={26} className="text-primary-v2" />
        </View>
        <View className="ml-3 flex-1">
          <AppText variant="lg" className="font-semibold text-text-v2">
            {t('app.locale.screen.misc.referralRewards')}
          </AppText>
          <AppText variant="sm" className="text-text-muted-v2">
            {t('app.locale.screen.misc.referralRewardsSubtitle')}
          </AppText>
        </View>
        <AppIcon icon={ChevronRight} size={22} className="text-text-muted-v2" />
      </AppPressable>
      <AppLoadingModal
        visible={isPending}
        message={t('app.locale.screen.misc.pleaseWaitLoadingYourReferralCode')}
      />
    </AppScreen>
  );
}
