import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
} from 'react-native-reanimated';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppBottomSheetProps } from './types';
import { AppIcon } from '../AppIcon';
import { AppPressable } from '../AppPressable';
import { AppText } from '../AppText';
import React from 'react';
import { X } from 'lucide-react-native';
import { cn } from '@/utils';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function AppBottomSheet({
  visible,
  onClose,
  title,
  subtitle,
  children,
  scrollable = false,
  className,
}: AppBottomSheetProps) {
  const { bottom } = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end">
        <Animated.View
          entering={FadeIn.duration(180)}
          exiting={FadeOut.duration(180)}
          style={StyleSheet.absoluteFill}
        >
          <Pressable
            className="flex-1 bg-black/60"
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Close"
          />
        </Animated.View>

        <Animated.View
          entering={SlideInDown.springify().damping(20).stiffness(180)}
          exiting={SlideOutDown.duration(200)}
          style={scrollable ? styles.scrollableSheet : styles.sheet}
        >
          <View
            className={cn(
              'rounded-t-[32px] border border-b-0 border-primary-v2/30 bg-surface-v2 px-5 pt-3',
              className,
            )}
            style={[
              styles.surface,
              scrollable && styles.scrollableSurface,
              { paddingBottom: bottom + 16 },
            ]}
          >
            <View className="mb-3 items-center">
              <View className="h-1.5 w-12 rounded-full bg-primary-v2/30" />
            </View>

            {(!!title || !!subtitle) && (
              <View className="mb-4 flex-row items-start">
                <View className="flex-1 pr-3">
                  {!!title && (
                    <AppText
                      variant="xl"
                      className="font-bold text-text-v2"
                      accessibilityRole="header"
                    >
                      {title}
                    </AppText>
                  )}
                  {!!subtitle && (
                    <AppText
                      variant="sm"
                      className="mt-1 leading-5 text-text-muted-v2"
                    >
                      {subtitle}
                    </AppText>
                  )}
                </View>
                <AppPressable
                  accessibilityRole="button"
                  accessibilityLabel="Close"
                  onPress={onClose}
                  hitSlop={8}
                  className="h-10 w-10 items-center justify-center rounded-full bg-primary-v2/15"
                >
                  <AppIcon icon={X} size={20} className="text-text-v2" />
                </AppPressable>
              </View>
            )}

            {scrollable ? (
              <ScrollView
                style={styles.scrollableBody}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator
                keyboardShouldPersistTaps="handled"
              >
                {children}
              </ScrollView>
            ) : (
              children
            )}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sheet: { maxHeight: '88%' },
  scrollableSheet: { height: '88%' },
  surface: { flexShrink: 1, minHeight: 0 },
  scrollableSurface: { flex: 1 },
  scrollableBody: { flex: 1, minHeight: 0 },
  scrollContent: { paddingBottom: 4 },
});
