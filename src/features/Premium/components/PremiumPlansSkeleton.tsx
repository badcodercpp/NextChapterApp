import React, { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';

import Skeleton from 'react-native-reanimated-skeleton';
import { useResolveClassNames } from 'uniwind';

const PLACEHOLDER_COUNT = 2;

// Mirrors a plan card: name, duration and price on the left, discount badge
// and radio on the right.
const PLAN_LAYOUT: ComponentProps<typeof Skeleton>['layout'] = [
  {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '100%',
    children: [
      {
        children: [
          { key: 'name', width: 190, height: 22, borderRadius: 8 },
          {
            key: 'duration',
            width: 140,
            height: 14,
            borderRadius: 7,
            marginTop: 8,
          },
          {
            key: 'price',
            width: 96,
            height: 34,
            borderRadius: 12,
            marginTop: 10,
          },
        ],
      },
      {
        alignItems: 'flex-end',
        children: [
          { key: 'discount', width: 64, height: 24, borderRadius: 12 },
          {
            key: 'radio',
            width: 24,
            height: 24,
            borderRadius: 12,
            marginTop: 8,
          },
        ],
      },
    ],
  },
];

export function PremiumPlansSkeleton() {
  const { color: boneColor } = useResolveClassNames('text-border-v2');
  const { color: highlightColor } = useResolveClassNames('text-selected-v2');

  return (
    <View accessibilityRole="progressbar" accessibilityLabel="Loading plans">
      {Array.from({ length: PLACEHOLDER_COUNT }).map((_, index) => (
        <View key={index} className="mb-3 pt-2">
          <View className="rounded-[20px] border border-primary-v2/25 bg-surface-v2 px-3 py-3">
            <Skeleton
              isLoading
              containerStyle={styles.skeleton}
              animationDirection="horizontalRight"
              boneColor={boneColor?.toString()}
              highlightColor={highlightColor?.toString()}
              layout={PLAN_LAYOUT}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    width: '100%',
  },
});
