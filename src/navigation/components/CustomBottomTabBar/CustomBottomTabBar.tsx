import {
  BookIcon,
  ChartBarIcon,
  History,
  HomeIcon,
  LucideIcon,
  SparklesIcon,
} from 'lucide-react-native';

import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { TabButton } from './TabButton';
import { TabRoutes } from '@/navigation/Tab/TabRoutes';
import { View } from 'react-native';
import { styles } from './styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const NO_TAB_ICON_ROUTES: Array<string> = [
  TabRoutes.DailySessionTab,
  TabRoutes.Mentor,
  TabRoutes.BreathingTab,
  TabRoutes.MeditationTab,
];

const ICONS: Record<string, LucideIcon> = {
  [TabRoutes.Home]: HomeIcon,

  [TabRoutes.Journal]: BookIcon,

  [TabRoutes.AI]: SparklesIcon,

  [TabRoutes.Progress]: ChartBarIcon,

  [TabRoutes.DailySessionHistoryTab]: History,
};

export function CustomBottomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const currentRoute = state.routes[state.index];

  const { tabBarStyle } = descriptors[currentRoute.key].options;

  //@ts-ignore
  if (tabBarStyle?.display === 'none') {
    return null;
  }

  return (
    <View style={styles.parentContainer} className="">
      <View
        style={[styles.container, { bottom: insets.bottom - 8 }]}
        className="bg-background border-t border-border"
      >
        <View className="bg-background flex flex-row items-center justify-between px-3 pt-2">
          {state.routes.map((route, index) => {
            if (NO_TAB_ICON_ROUTES.includes(route.name)) {
              return null;
            }
            const focused = state.index === index;

            const label = descriptors[route.key].options.title ?? route.name;

            return (
              <TabButton
                key={route.key}
                focused={focused}
                icon={ICONS[route.name]}
                label={label}
                onPress={() => navigation.navigate(route.name)}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}

export const BottomTabBar = (props: BottomTabBarProps) => (
  <CustomBottomTabBar {...props} />
);
