import { AppHeaderIconButton } from '@/components';
import { Share2 } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';

interface RecoveryProgressShareButtonProps {
  handleSharePress: () => Promise<void>;
}

export function RecoveryProgressShareButton({
  handleSharePress,
}: RecoveryProgressShareButtonProps) {
  const { t } = useTranslation();
  return (
    <AppHeaderIconButton
      icon={Share2}
      accessibilityLabel={t('app.locale.route.shareRecoveryProgress')}
      onPress={handleSharePress}
    />
  );
}
