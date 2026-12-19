import { DrawerRoutes } from './DrawerRoutes';
import { NavigatorScreenParams } from '@react-navigation/native';
import { TabParamList } from '../Tab/TabParamList';

export type DrawerParamList = {
  [DrawerRoutes.Tabs]: NavigatorScreenParams<TabParamList>;

  [DrawerRoutes.Profile]: undefined;

  [DrawerRoutes.Settings]: undefined;

  [DrawerRoutes.Notifications]: undefined;

  [DrawerRoutes.Help]: undefined;

  [DrawerRoutes.About]: undefined;

  [DrawerRoutes.RateUs]: undefined;

  [DrawerRoutes.ReferToFriend]: undefined;

  [DrawerRoutes.Premium]: undefined;

  [DrawerRoutes.Account]: undefined;

  [DrawerRoutes.Relief]: undefined;

  [DrawerRoutes.AppWebView]: {
    type: 'privacy' | 'terms';
  };
};
