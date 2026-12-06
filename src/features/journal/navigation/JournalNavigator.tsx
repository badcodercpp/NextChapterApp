import {
  AppHeaderIconButton,
  NavigatorAppHeader,
  appHeaderOptions,
} from '@/components';
import {
  EditJournalScreen,
  JournalHistoryScreen,
  JournalScreen,
} from '../screens';

import { JournalRoutes } from './JournalRoutes';
import { JournalStackParamList } from './JournalStackParamList';
import { Search } from 'lucide-react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<JournalStackParamList>();

const JournalSearchButton = () => (
  <AppHeaderIconButton icon={Search} accessibilityLabel="Search journals" />
);

export function JournalNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.journal'),
            subtitle: t('app.locale.route.journal.subtitle'),
          }),
        }}
        name={JournalRoutes.CreateJournal}
        component={JournalScreen}
      />

      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.journal.history'),
            subtitle: t('app.locale.route.journal.history.subtitle'),
            headerRight: JournalSearchButton,
          }),
        }}
        name={JournalRoutes.JournalHistory}
        component={JournalHistoryScreen}
      />

      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.journal'),
            subtitle: t('app.locale.route.journal.subtitle'),
          }),
        }}
        name={JournalRoutes.EditJournal}
        component={EditJournalScreen}
      />
    </Stack.Navigator>
  );
}
