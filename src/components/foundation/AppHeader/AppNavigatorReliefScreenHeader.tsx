import { AppDrawerScreenHeader } from './AppDrawerScreenHeader';
import { DrawerActions } from '@react-navigation/native';
import { DrawerRoutes } from '@/navigation/Drawer/DrawerRoutes';
import type { NativeStackHeaderProps } from '@react-navigation/native-stack';

export const AppNavigatorReliefScreenHeader = (
  props: NativeStackHeaderProps,
) => (
  <AppDrawerScreenHeader
    {...props}
    title={props.options.title}
    backDisabled={false}
    onBack={() => {
      const drawerNavigation = props.navigation.getParent();

      drawerNavigation?.navigate(DrawerRoutes.Tabs);

      drawerNavigation?.dispatch(DrawerActions.openDrawer());
    }}
  />
);
