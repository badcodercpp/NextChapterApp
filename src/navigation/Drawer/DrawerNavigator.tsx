import { AboutNavigator } from '@/features/About/navigation';
import { AccountNavigator } from '@/features/Account/navigation';
import { AppWebViewNavigator } from '@/features/AppWebView/navigation';
import { CustomDrawer } from '../components/CustomDrawer';
import { DrawerParamList } from './DrawerParamList';
import { DrawerRoutes } from './DrawerRoutes';
import { FeatureCardAccessProvider } from './FeatureCardAccessProvider';
import { HelpNavigator } from '@/features/Help/navigation';
import { NotificationScreen } from '@/features/Notification/screens';
import { PremiumNavigator } from '@/features/Premium';
import { ProfileNavigator } from '@/features/Profile';
import { RateUsNavigator } from '@/features/RateUs';
import { ReferToFriendNavigator } from '@/features/ReferToFriend';
import { ReliefNavigator } from '@/features/Relief/navigation';
import { SettingsNavigator } from '@/features/Settings/navigation';
import { TabNavigator } from '../Tab/TabNavigator';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Drawer = createDrawerNavigator<DrawerParamList>();

export function DrawerNavigator() {
  return (
    <Drawer.Navigator
      backBehavior="history"
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
      }}
      drawerContent={CustomDrawer}
    >
      <Drawer.Screen name={DrawerRoutes.Tabs}>
        {({ navigation }) => (
          <FeatureCardAccessProvider navigation={navigation}>
            <TabNavigator />
          </FeatureCardAccessProvider>
        )}
      </Drawer.Screen>

      <Drawer.Screen name={DrawerRoutes.Account} component={AccountNavigator} />
      <Drawer.Screen name={DrawerRoutes.Relief} component={ReliefNavigator} />

      <Drawer.Screen name={DrawerRoutes.About} component={AboutNavigator} />

      <Drawer.Screen
        name={DrawerRoutes.AppWebView}
        component={AppWebViewNavigator}
      />

      <Drawer.Screen name={DrawerRoutes.Profile} component={ProfileNavigator} />

      <Drawer.Screen
        name={DrawerRoutes.Settings}
        component={SettingsNavigator}
      />

      <Drawer.Screen name={DrawerRoutes.Notifications}>
        {({ navigation }) => (
          <FeatureCardAccessProvider navigation={navigation}>
            <NotificationScreen />
          </FeatureCardAccessProvider>
        )}
      </Drawer.Screen>

      <Drawer.Screen name={DrawerRoutes.Help} component={HelpNavigator} />

      <Drawer.Screen name={DrawerRoutes.RateUs}>
        {({ navigation }) => (
          <FeatureCardAccessProvider navigation={navigation}>
            <RateUsNavigator />
          </FeatureCardAccessProvider>
        )}
      </Drawer.Screen>
      <Drawer.Screen name={DrawerRoutes.Premium} component={PremiumNavigator} />

      <Drawer.Screen name={DrawerRoutes.ReferToFriend}>
        {({ navigation }) => (
          <FeatureCardAccessProvider navigation={navigation}>
            <ReferToFriendNavigator />
          </FeatureCardAccessProvider>
        )}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
}
