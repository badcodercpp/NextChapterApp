import { APP_DISPLAY_NAME, SUPPORT_EMAIL } from '@env';
import {
  APP_PATTERN_ARTWORK_VARIANTS,
  AppHeroArtwork,
  AppIcon,
  AppPatternArtwork,
  AppPressable,
  AppScreen,
  AppText,
} from '@/components';
import {
  ChevronDown,
  ChevronRight,
  Headphones,
  Mail,
  MessageCircleQuestion,
  Search,
} from 'lucide-react-native';
import { Linking, TextInput, View } from 'react-native';

import type { HelpStackParamList } from '../navigation/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HELP_TOPICS as TOPICS } from '../data/helpTopics';
import { cn } from '@/utils';
import { showToast } from '@/components/Toast';
import { useCSSVariable } from 'uniwind';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export function HelpScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<HelpStackParamList>>();
  const [query, setQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const placeholderColor = useCSSVariable('--color-text-muted-v2');

  const { t } = useTranslation();

  const FAQS = [
    {
      id: 'free',
      question: t('app.locale.screen.misc.isKhudSeFree'),
      answer: t('app.locale.screen.misc.khudSeFreeAnswer'),
    },
    {
      id: 'journey',
      question: t('app.locale.screen.misc.howDoes90DayJourneyWork'),
      answer: t('app.locale.screen.misc.nine0DayJourneyAnswer'),
    },
    {
      id: 'privacy',
      question: t('app.locale.screen.misc.privacyQuestion'),
      answer: t('app.locale.screen.misc.privacyAnswer'),
    },
  ];

  const search = query.trim().toLowerCase();
  const topics = TOPICS.filter(
    topic =>
      !search ||
      `${topic.title} ${topic.subtitle}`.toLowerCase().includes(search),
  );
  const faqs = FAQS.filter(
    faq =>
      !search || `${faq.question} ${faq.answer}`.toLowerCase().includes(search),
  );

  const contactSupport = () =>
    Linking.openURL(`mailto:${SUPPORT_EMAIL}`).catch(() =>
      showToast(`Email us at ${SUPPORT_EMAIL}`, 'info'),
    );

  return (
    <AppScreen
      scroll
      keyboard
      safeArea={false}
      safeTop={false}
      className="bg-background-v2"
      contentClassName="grow bg-background-v2 px-4 pb-8 pt-4"
    >
      <View className="-mx-4 -mt-4 px-4 pb-1 pt-4">
        <AppHeroArtwork />
        <AppText variant="sm" className="font-semibold text-primary-v2">
          {APP_DISPLAY_NAME}
        </AppText>
        <AppText variant="3xl" className="mt-1 font-bold text-text-v2">
          {t('app.locale.screen.misc.howCanWeHelp')}
        </AppText>
        <AppText variant="sm" className="mt-1 max-w-[300px] text-text-muted-v2">
          {t('app.locale.screen.misc.findAnswersGetSupport')} {APP_DISPLAY_NAME}
          .
        </AppText>
      </View>

      <View className="mt-5 flex-row items-center rounded-2xl border border-primary-v2/40 bg-surface-v2 px-4">
        <AppIcon icon={Search} size={20} className="text-primary-v2" />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t('app.locale.screen.misc.searchForHelp')}
          placeholderTextColor={
            typeof placeholderColor === 'string' ? placeholderColor : undefined
          }
          returnKeyType="search"
          className="ml-3 h-12 flex-1 text-base text-text-v2"
        />
      </View>

      {topics.length > 0 && (
        <>
          <AppText variant="xl" className="mb-3 mt-6 font-bold text-text-v2">
            {t('app.locale.screen.misc.popularTopics')}
          </AppText>
          {topics.map((topic, index) => (
            <AppPressable
              key={topic.id}
              accessibilityRole="button"
              accessibilityLabel={topic.title}
              onPress={() =>
                navigation.navigate('HelpTopic', { topicId: topic.id })
              }
              className="mb-2 flex-row items-center overflow-hidden rounded-2xl border border-primary-v2/30 bg-surface-v2 p-2.5"
            >
              <AppPatternArtwork
                variant={
                  APP_PATTERN_ARTWORK_VARIANTS[
                    index % APP_PATTERN_ARTWORK_VARIANTS.length
                  ]
                }
                className="w-2/5"
                icon={topic.icon}
              />
              <View className="h-12 w-12 items-center justify-center rounded-xl bg-primary-v2/20">
                <AppIcon
                  icon={topic.icon}
                  size={24}
                  className="text-primary-v2"
                />
              </View>
              <View className="ml-3 flex-1">
                <AppText variant="lg" className="font-semibold text-text-v2">
                  {topic.title}
                </AppText>
                <AppText variant="xs" className="text-text-muted-v2">
                  {topic.subtitle}
                </AppText>
              </View>
              <AppIcon icon={ChevronRight} size={20} className="text-text-v2" />
            </AppPressable>
          ))}
        </>
      )}

      {faqs.length > 0 && (
        <>
          <AppText variant="xl" className="mb-3 mt-5 font-bold text-text-v2">
            {t('app.locale.screen.misc.frequentlyAskedQuestions')}
          </AppText>
          <View className="overflow-hidden rounded-2xl border border-primary-v2/30 bg-surface-v2 px-4">
            <AppPatternArtwork
              variant="waves"
              className="h-32 w-full"
              icon={MessageCircleQuestion}
              iconClassName="bottom-auto top-2 right-12"
            />
            {faqs.map((faq, index) => {
              const open = openFaq === faq.id;
              return (
                <View
                  key={faq.id}
                  className={cn(index > 0 && 'border-t border-border-v2')}
                >
                  <AppPressable
                    accessibilityRole="button"
                    accessibilityState={{ expanded: open }}
                    className="flex-row items-center justify-between py-4"
                    onPress={() => setOpenFaq(open ? null : faq.id)}
                  >
                    <AppText variant="md" className="flex-1 pr-3 text-text-v2">
                      {faq.question}
                    </AppText>
                    <AppIcon
                      icon={open ? ChevronDown : ChevronRight}
                      size={20}
                      className="text-text-v2"
                    />
                  </AppPressable>
                  {open && (
                    <AppText
                      variant="sm"
                      className="-mt-1 pb-4 text-text-muted-v2"
                    >
                      {faq.answer}
                    </AppText>
                  )}
                </View>
              );
            })}
          </View>
        </>
      )}

      {topics.length === 0 && faqs.length === 0 && (
        <AppText variant="md" className="mt-10 text-center text-text-muted-v2">
          {t('app.locale.screen.misc.noResultsFound')}
        </AppText>
      )}

      <View className="mt-6">
        <AppPressable
          accessibilityRole="button"
          accessibilityLabel="Contact Support"
          className="h-14 flex-row items-center justify-center rounded-2xl bg-primary-v2"
          onPress={contactSupport}
        >
          <AppIcon icon={Headphones} size={22} className="text-on-primary-v2" />
          <AppText
            variant="lg"
            className="ml-3 font-semibold text-on-primary-v2"
          >
            {t('app.locale.screen.misc.contactSupport')}
          </AppText>
        </AppPressable>
        <View className="mt-3 flex-row items-center justify-center">
          <AppIcon icon={Mail} size={18} className="text-primary-v2" />
          <AppText variant="sm" className="ml-2 text-text-muted-v2">
            {SUPPORT_EMAIL}
          </AppText>
        </View>
      </View>
    </AppScreen>
  );
}
