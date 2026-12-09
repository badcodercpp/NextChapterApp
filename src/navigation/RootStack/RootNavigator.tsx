import { AppScreenLoader } from '@/components';
import { DrawerNavigator } from '../Drawer/DrawerNavigator';
import { LandingNavigator } from '@/features/Landing/navigation/LandingNavigator';
import { NavigationContainer } from '@react-navigation/native';
import { RootRoutes } from './RootRoutes';
import { RootStackParamList } from './RootStackParamList';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { navigationRef } from '@/navigation/RootNavigation';
import { selectAuthStatus } from '@/state/selectors';
import { useAuthBootstrap } from '@/hooks/useAuthBootstrap';
import { useNavigationTheme } from '@/hooks/useNavigationTheme';
import { useSelector } from 'react-redux';

const Root = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const navigationTheme = useNavigationTheme();
  const { bootstrapFinished, isBootstrapping } = useAuthBootstrap();

  const authStatus = useSelector(selectAuthStatus);
  const isLoggedIn = bootstrapFinished && authStatus === 'authenticated';

  if (isBootstrapping || authStatus === 'checking') {
    return <AppScreenLoader />;
  }

  return (
    <NavigationContainer ref={navigationRef} theme={navigationTheme}>
      <Root.Navigator screenOptions={{ headerShown: false }} id="RootStack">
        {isLoggedIn ? (
          <Root.Screen name={RootRoutes.Main} component={DrawerNavigator} />
        ) : (
          <Root.Screen
            name={RootRoutes.LandingStack}
            component={LandingNavigator}
          />
        )}
      </Root.Navigator>
    </NavigationContainer>
  );
}
