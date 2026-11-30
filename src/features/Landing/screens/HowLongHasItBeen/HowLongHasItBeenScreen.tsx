import {
  APP_PATTERN_ARTWORK_VARIANTS,
  AppIcon,
  AppPatternArtwork,
  AppPressable,
  AppScreen,
  AppText,
} from '@/components';
import { ArrowRight, CalendarClock, Check, Lock } from 'lucide-react-native';

import { Controller } from 'react-hook-form';
import { TIMELINES } from '../../constants';
import { View } from 'react-native';
import { cn } from '@/utils';
import { useHowLongHasItBeen } from './useHowLongHasItBeen';
import { useTranslation } from 'react-i18next';

export function HowLongHasItBeenScreen() {
  const { control, submitHowLongHasItBeen } = useHowLongHasItBeen();
  const { t } = useTranslation();

  return (
    <AppScreen
      scroll
      safeArea={false}
      safeTop={false}
      className="bg-background-v2"
      contentClassName="grow items-center bg-background-v2 px-5 pb-6 pt-2"
    >
      <View className="w-full max-w-md flex-1">
        <View className="items-center pb-6 pt-5">
          <View className="h-20 w-20 items-center justify-center rounded-3xl bg-primary-v2">
            <AppIcon
              icon={CalendarClock}
              size={34}
              className="text-on-primary-v2"
            />
          </View>
          <AppText
            variant="3xl"
            className="mt-5 text-center font-bold text-text-v2"
          >
            {t('app.locale.screen.howLongHasItBeenScreen.howLongHasItBeen')}
          </AppText>
          <AppText
            variant="sm"
            className="mt-3 text-center leading-body text-text-muted-v2"
          >
            {t('app.locale.screen.howLongHasItBeenScreen.helpsUsSupportYou')}
          </AppText>
        </View>

        <Controller
          control={control}
          name="howLongHasItBeen"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <>
              <View accessibilityRole="radiogroup">
                {TIMELINES.map((item, index) => {
                  const selected = value === item.id;
                  return (
                    <AppPressable
                      key={item.id}
                      accessibilityRole="radio"
                      accessibilityLabel={item.title}
                      accessibilityHint={item.subtitle}
                      accessibilityState={{ checked: selected }}
                      className={cn(
                        'mb-3 min-h-20 flex-row items-center overflow-hidden rounded-3xl border p-4',
                        selected
                          ? 'border-primary-v2 bg-selected-v2'
                          : 'border-border-v2 bg-surface-v2',
                      )}
                      onPress={() => onChange(item.id)}
                    >
                      <AppPatternArtwork
                        variant={
                          APP_PATTERN_ARTWORK_VARIANTS[
                            index % APP_PATTERN_ARTWORK_VARIANTS.length
                          ]
                        }
                        icon={item.icon}
                        iconClassName="right-0 -bottom-4"
                        className="w-1/3 opacity-60"
                      />
                      <View className="h-11 w-11 items-center justify-center rounded-xl bg-input-v2">
                        <AppIcon
                          icon={item.icon}
                          size={25}
                          className="text-link-v2"
                        />
                      </View>
                      <View className="mx-3 flex-1">
                        <AppText
                          variant="md"
                          className="font-semibold text-text-v2"
                        >
                          {item.title}
                        </AppText>
                        <AppText
                          variant="sm"
                          className="mt-1 text-text-muted-v2"
                        >
                          {item.subtitle}
                        </AppText>
                      </View>
                      <View
                        className={cn(
                          'h-5 w-5 items-center justify-center rounded-full border',
                          selected
                            ? 'border-primary-v2 bg-primary-v2'
                            : 'border-border-v2',
                        )}
                      >
                        {selected && (
                          <AppIcon
                            icon={Check}
                            size={13}
                            className="text-on-primary-v2"
                          />
                        )}
                      </View>
                    </AppPressable>
                  );
                })}
              </View>
              {error && (
                <AppText
                  accessibilityRole="alert"
                  variant="sm"
                  className="mb-3 text-center text-error"
                >
                  {error.message}
                </AppText>
              )}
            </>
          )}
        />

        <View className="mt-auto pt-3">
          <AppPressable
            accessibilityRole="button"
            accessibilityLabel="Continue"
            className="min-h-14 flex-row items-center justify-center rounded-2xl bg-primary-v2 px-4 py-4"
            onPress={submitHowLongHasItBeen}
          >
            <AppText variant="lg" className="font-semibold text-on-primary-v2">
              {t('app.locale.common.continue')}
            </AppText>
            <View className="ml-3">
              <AppIcon
                icon={ArrowRight}
                size={22}
                className="text-on-primary-v2"
              />
            </View>
          </AppPressable>
          <View className="mt-4 flex-row items-center justify-center">
            <AppIcon icon={Lock} size={13} className="text-text-muted-v2" />
            <AppText
              variant="xs"
              className="ml-2 text-center text-text-muted-v2"
            >
              {t('app.locale.common.yourPrivacyIsOurPrivacy')}
            </AppText>
          </View>
        </View>
      </View>
    </AppScreen>
  );
}
