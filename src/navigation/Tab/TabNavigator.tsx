import { AIChatNavigator } from '@/features/AIChat';
import { BreathingNavigator } from '@/features/Breathing/navigation';
import { CardAccessContext } from '@/components/foundation/AppCard/CardAccess';
import { BottomTabBar } from '../components/CustomBottomTabBar';
import { DailySessionHistoryNavigator } from '@/features/DailySessionHistory/navigation';
import { DailySessionNavigator } from '@/features/DailySession';
import { HomeNavigator } from '@/features/home';
import { JournalNavigator } from '@/features/journal';
import { MeditationNavigator } from '@/features/Meditation/navigation';
import { MentorChatNavigator } from '@/features/mentors/navigation';
import { RecoveryProgressNavigator } from '@/features/RecoveryProgress/navigation';
import { TabParamList } from './TabParamList';
import { TabRoutes } from './TabRoutes';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTranslation } from 'react-i18next';

const Tab = createBottomTabNavigator<TabParamList>();

export function TabNavigator() {
  const { t } = useTranslation();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={BottomTabBar}
    >
      <Tab.Screen
        options={{
          headerShown: false,
          title: t('app.locale.navigation.home'),
        }}
        name={TabRoutes.Home}
        component={HomeNavigator}
      />

      <Tab.Screen
        options={{
          headerShown: false,
          title: t('app.locale.navigation.journal'),
          // enable this to hide bottom bar
          // tabBarStyle: {
          //   display: 'none',
          // },
        }}
        name={TabRoutes.Journal}
        component={JournalNavigator}
      />

      <Tab.Screen
        options={{
          headerShown: false,
          title: t('app.locale.navigation.ai'),
          tabBarStyle: {
            display: 'none',
          },
        }}
        name={TabRoutes.AI}
      >
        {() => (
          <CardAccessContext.Provider value={null}>
            <AIChatNavigator />
          </CardAccessContext.Provider>
        )}
      </Tab.Screen>

      <Tab.Screen
        options={{
          headerShown: false,
          title: t('app.locale.navigation.progress'),
          tabBarStyle: {
            display: 'none',
          },
        }}
        name={TabRoutes.Progress}
        component={RecoveryProgressNavigator}
      />

      <Tab.Screen
        options={{
          headerShown: false,
          title: t('app.locale.navigation.mentors'),
          tabBarStyle: {
            display: 'none',
          },
        }}
        name={TabRoutes.Mentor}
        component={MentorChatNavigator}
      />

      <Tab.Screen
        options={{
          headerShown: false,
          title: t('app.locale.navigation.mentors'),
          tabBarStyle: {
            display: 'none',
          },
          tabBarButton: () => null,
        }}
        name={TabRoutes.DailySessionTab}
        component={DailySessionNavigator}
      />

      <Tab.Screen
        options={{
          headerShown: false,
          title: t('app.locale.navigation.mentors'),
          tabBarStyle: {
            display: 'none',
          },
          tabBarButton: () => null,
        }}
        name={TabRoutes.DailySessionHistoryTab}
      >
        {() => (
          <CardAccessContext.Provider value={null}>
            <DailySessionHistoryNavigator />
          </CardAccessContext.Provider>
        )}
      </Tab.Screen>

      <Tab.Screen
        options={{
          headerShown: false,
          title: t('app.locale.calm.home.meditation.title'),
          tabBarStyle: {
            display: 'none',
          },
          tabBarButton: () => null,
        }}
        name={TabRoutes.MeditationTab}
        component={MeditationNavigator}
      />

      <Tab.Screen
        options={{
          headerShown: false,
          title: t('app.locale.calm.home.breathing.title'),
          tabBarStyle: {
            display: 'none',
          },
          tabBarButton: () => null,
        }}
        name={TabRoutes.BreathingTab}
        component={BreathingNavigator}
      />
    </Tab.Navigator>
  );
}
