import { AppCard } from '@/components/foundation/AppCard';
import { AppIcon } from '@/components/foundation/AppIcon';
import { AppText } from '@/components/foundation/AppText';
import { LucideIcon } from 'lucide-react-native';
import React from 'react';
import { View } from 'react-native';

export interface SessionStat {
  icon: LucideIcon;
  label: string;
  value: string;
}

interface SessionStatsCardProps {
  title: string;
  subtitle?: string;
  stats: SessionStat[];
}

export function SessionStatsCard({
  title,
  subtitle,
  stats,
}: SessionStatsCardProps) {
  return (
    <AppCard
      lockExempt
      decorated
      className="overflow-hidden rounded-[24px] border border-primary-v2/30 bg-background-v2 p-4"
    >
      <View pointerEvents="none" className="absolute inset-0 bg-primary-v2/5" />
      <AppText variant="md" className="font-semibold text-text-v2">
        {title}
      </AppText>
      {subtitle && (
        <AppText variant="xs" className="mt-1 text-text-muted-v2">
          {subtitle}
        </AppText>
      )}
      <View className="mt-3 flex-row items-stretch">
        {stats.map((stat, index) => (
          <React.Fragment key={stat.label}>
            <View className="min-w-0 flex-1 items-center px-1">
              <View className="h-9 w-9 items-center justify-center rounded-full bg-primary-v2/15">
                <AppIcon icon={stat.icon} size={19} className="text-link-v2" />
              </View>
              <AppText
                variant="md"
                className="mt-1 text-center font-bold text-text-v2"
                numberOfLines={1}
              >
                {stat.value}
              </AppText>
              <AppText
                variant="xs"
                className="mt-0.5 text-center text-text-muted-v2"
                numberOfLines={2}
              >
                {stat.label}
              </AppText>
            </View>
            {index < stats.length - 1 && (
              <View className="my-1 w-px bg-primary-v2/20" />
            )}
          </React.Fragment>
        ))}
      </View>
    </AppCard>
  );
}
