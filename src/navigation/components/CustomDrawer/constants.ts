import {
  BookIcon,
  ChartBarIncreasing,
  HeartHandshake,
  HelpCircleIcon,
  HomeIcon,
  LogOutIcon,
  Share2,
  SparklesIcon,
  StarPlus,
  UserIcon,
  UserRound,
} from 'lucide-react-native';

import { DrawerMenuItem } from './types';
import { DrawerRoutes } from '@/navigation/Drawer/DrawerRoutes';
import { TabRoutes } from '@/navigation/Tab/TabRoutes';
import { getLocaleString } from '@/utils';

export const MAIN_MENU: DrawerMenuItem[] = [
  {
    id: 'home',
    title: 'Home',
    route: TabRoutes.Home,
    icon: HomeIcon,
  },
  {
    id: 'journal',
    title: 'Journal',
    route: TabRoutes.Journal,
    icon: BookIcon,
  },
  {
    id: 'ai',
    title: 'AI Companion',
    route: TabRoutes.AI,
    icon: SparklesIcon,
  },
  {
    id: 'progress',
    title: 'Progress',
    route: TabRoutes.Progress,
    icon: ChartBarIncreasing,
  },
  {
    id: 'profile',
    title: 'Profile',
    route: TabRoutes.Mentor,
    icon: UserIcon,
  },
];

export const getSettingsMenu = () => {
  return [
    {
      id: 'account',
      title: getLocaleString('app.locale.route.account'),
      route: DrawerRoutes.Account,
      icon: UserRound,
    },
    {
      id: 'relief',
      title: getLocaleString('app.locale.route.relief'),
      route: DrawerRoutes.Relief,
      icon: HeartHandshake,
    },
    // {
    //   id: 'profile',
    //   title: getLocaleString('app.locale.settingMenu.profile'),
    //   route: DrawerRoutes.Profile,
    //   icon: User,
    // },
    // {
    //   id: 'settings',
    //   title: getLocaleString('app.locale.settingMenu.settings'),
    //   route: DrawerRoutes.Settings,
    //   icon: SettingsIcon,
    // },
    {
      id: 'rateus',
      title: getLocaleString('app.locale.settingMenu.rateUs'),
      route: DrawerRoutes.RateUs,
      icon: StarPlus,
    },
    {
      id: 'refertofriend',
      title: getLocaleString('app.locale.settingMenu.referToFriend'),
      route: DrawerRoutes.ReferToFriend,
      icon: Share2,
    },
    {
      id: 'help',
      title: getLocaleString('app.locale.settingMenu.help'),
      route: DrawerRoutes.Help,
      icon: HelpCircleIcon,
    },
  ];
};

export const LOGOUT_ITEM: DrawerMenuItem = {
  id: 'logout',
  title: getLocaleString('app.locale.settingMenu.signOut'),
  route: '',
  icon: LogOutIcon,
};
