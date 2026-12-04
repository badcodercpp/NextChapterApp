import { AppCard, AppIcon, AppText } from '@/components';
import {
  BarChart3,
  BookOpen,
  MessageCircle,
  Trash2,
  Trophy,
  UserRound,
} from 'lucide-react-native';

import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

interface DeletionItem {
  id: string;
  label: string;
  icon: typeof BookOpen;
}

interface DeletionSummaryCardProps {
  items?: DeletionItem[];
}

export function DeletionSummaryCard({ items }: DeletionSummaryCardProps) {
  const { t } = useTranslation();

  const DEFAULT_ITEMS: DeletionItem[] = [
    {
      id: 'journal',
      label: t('app.locale.screen.misc.allJournalEntries'),
      icon: BookOpen,
    },
    {
      id: 'progress',
      label: t('app.locale.screen.misc.yourRecoveryProgress'),
      icon: BarChart3,
    },
    {
      id: 'achievements',
      label: t('app.locale.screen.misc.achievementsAndStreaks'),
      icon: Trophy,
    },
    {
      id: 'sessions',
      label: t('app.locale.screen.misc.sessionHistory'),
      icon: MessageCircle,
    },
    {
      id: 'profile',
      label: t('app.locale.screen.misc.profileInformation'),
      icon: UserRound,
    },
  ];

  const targetItems =
    items?.length && items?.length > 0 ? items : DEFAULT_ITEMS;

  return (
    <AppCard className="overflow-hidden rounded-[24px] border border-red-400/25 bg-red-500/[0.04] p-0">
      {/* Header */}
      <View className="flex-row items-center border-b border-red-400/20 px-4 py-4">
        <View className="mr-4 w-6 items-center">
          <AppIcon
            icon={Trash2}
            size={20}
            className="text-red-400"
            strokeWidth={2.5}
          />
        </View>

        <AppText
          variant="sm"
          className="font-semibold uppercase tracking-[2px] text-red-400"
        >
          {t('app.locale.screen.misc.whatWillBeDeleted')}
        </AppText>
      </View>

      {/* Items */}
      <View className="px-4 pb-1 pt-4">
        {targetItems.map(item => (
          <View
            key={item.id}
            className="mb-4 py-1 flex-row items-center last:mb-0"
          >
            {/* Icon Circle */}
            <View className="mr-4 h-6 w-6 items-center justify-center rounded-full border border-red-400/30 bg-red-400/[0.03]">
              <AppIcon
                icon={item.icon}
                size={16}
                className="text-red-400"
                strokeWidth={2}
              />
            </View>

            {/* Label */}
            <AppText
              variant="sm"
              className="flex-1 text-text-muted-v2"
              numberOfLines={2}
            >
              {item.label}
            </AppText>
          </View>
        ))}
      </View>
    </AppCard>
  );
}
