import { AppPressable, AppText } from '@/components';
import Svg, { Path } from 'react-native-svg';

import { useTranslation } from 'react-i18next';

type GoogleAuthButtonProps = {
  loading: boolean;
  disabled: boolean;
  onPress: () => void;
};

export function GoogleAuthButton({
  loading,
  disabled,
  onPress,
}: GoogleAuthButtonProps) {
  const { t } = useTranslation();

  return (
    <AppPressable
      accessibilityRole="button"
      accessibilityLabel="Continue with Google"
      accessibilityState={{ busy: loading, disabled }}
      disabled={disabled}
      className="min-h-14 flex-row items-center justify-center rounded-2xl border border-border-v2 bg-input-v2 px-4 py-4"
      onPress={onPress}
    >
      <Svg width={22} height={22} viewBox="0 0 24 24" accessible={false}>
        <Path
          fill="#4285F4"
          d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.33 2.98-7.36Z"
        />
        <Path
          fill="#34A853"
          d="M12 22c2.7 0 4.96-.9 6.62-2.41l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.59A10 10 0 0 0 12 22Z"
        />
        <Path
          fill="#FBBC05"
          d="M6.41 13.92a6 6 0 0 1 0-3.84V7.49H3.07a10 10 0 0 0 0 9.02l3.34-2.59Z"
        />
        <Path
          fill="#EA4335"
          d="M12 5.96c1.47 0 2.79.5 3.82 1.49l2.87-2.87A9.62 9.62 0 0 0 12 2a10 10 0 0 0-8.93 5.49l3.34 2.59C7.2 7.72 9.4 5.96 12 5.96Z"
        />
      </Svg>
      <AppText
        variant="md"
        className="ml-3 shrink text-center font-semibold text-text-v2"
      >
        {loading
          ? t('app.locale.screen.misc.connecting')
          : t('app.locale.screen.misc.continueWithGoogle')}
      </AppText>
    </AppPressable>
  );
}
