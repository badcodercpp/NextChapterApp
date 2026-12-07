import { getLocaleString } from '@/utils';
import { APP_DISPLAY_NAME } from '@env';
import {
  BookOpen,
  CheckCircle2,
  CreditCard,
  Layers,
  type LucideIcon,
  ShieldCheck,
  User,
  UserPen,
} from 'lucide-react-native';

export type HelpTopicId =
  | 'start'
  | 'features'
  | 'account'
  | 'privacy'
  | 'billing';

export type HelpStep = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type HelpTopic = {
  id: HelpTopicId;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  overview: string;
  steps: HelpStep[];
  tip: string;
  related: HelpTopicId[];
};

export const HELP_TOPICS: HelpTopic[] = [
  {
    id: 'start',
    icon: BookOpen,
    title: getLocaleString('app.locale.help.gettingStarted'),
    subtitle: getLocaleString('app.locale.help.gettingStarted.subtitle'),
    overview: getLocaleString(
      'app.locale.help.gettingStarted.overview',
    ).replace('{APP_DISPLAY_NAME}', APP_DISPLAY_NAME || ''),
    steps: [
      {
        icon: User,
        title: getLocaleString(
          'app.locale.help.gettingStarted.step.createAccount',
        ),
        description: getLocaleString(
          'app.locale.help.gettingStarted.step.createAccount.description',
        ),
      },
      {
        icon: UserPen,
        title: getLocaleString(
          'app.locale.help.gettingStarted.step.setUpProfile',
        ),
        description: getLocaleString(
          'app.locale.help.gettingStarted.step.setUpProfile.description',
        ),
      },
      {
        icon: Layers,
        title: getLocaleString(
          'app.locale.help.gettingStarted.step.chooseJourney',
        ),
        description: getLocaleString(
          'app.locale.help.gettingStarted.step.chooseJourney.description',
        ),
      },
      {
        icon: CheckCircle2,
        title: getLocaleString(
          'app.locale.help.gettingStarted.step.startYourFirstTask',
        ),
        description: getLocaleString(
          'app.locale.help.gettingStarted.step.startYourFirstTask.description',
        ),
      },
    ],
    tip: getLocaleString('app.locale.help.gettingStarted.tip'),
    related: ['features', 'account'],
  },
  {
    id: 'features',
    icon: Layers,
    title: getLocaleString('app.locale.help.features'),
    subtitle: getLocaleString('app.locale.help.features.subtitle'),
    overview: getLocaleString('app.locale.help.features.overview').replace(
      '{APP_DISPLAY_NAME}',
      APP_DISPLAY_NAME || '',
    ),
    steps: [
      {
        icon: Layers,
        title: getLocaleString('app.locale.help.features.step.guidedJourneys'),
        description: getLocaleString(
          'app.locale.help.features.step.guidedJourneys.description',
        ),
      },
      {
        icon: CheckCircle2,
        title: getLocaleString('app.locale.help.features.step.dailyTasks'),
        description: getLocaleString(
          'app.locale.help.features.step.dailyTasks.description',
        ),
      },
      {
        icon: BookOpen,
        title: getLocaleString('app.locale.help.features.step.moodCheckins'),
        description: getLocaleString(
          'app.locale.help.features.step.moodCheckins.description',
        ),
      },
      {
        icon: User,
        title: getLocaleString('app.locale.help.features.step.aiCompanion'),
        description: getLocaleString(
          'app.locale.help.features.step.aiCompanion.description',
        ),
      },
    ],
    tip: getLocaleString('app.locale.help.features.tip'),
    related: ['start', 'account'],
  },
  {
    id: 'account',
    icon: User,
    title: getLocaleString('app.locale.help.account'),
    subtitle: getLocaleString('app.locale.help.account.subtitle'),
    overview: getLocaleString('app.locale.help.account.overview'),
    steps: [
      {
        icon: UserPen,
        title: getLocaleString('app.locale.help.account.step.updateProfile'),
        description: getLocaleString(
          'app.locale.help.account.step.updateProfile.description',
        ),
      },
      {
        icon: ShieldCheck,
        title: getLocaleString(
          'app.locale.help.account.step.updatePreferences',
        ),
        description: getLocaleString(
          'app.locale.help.account.step.updatePreferences.description',
        ),
      },
      {
        icon: User,
        title: getLocaleString('app.locale.help.account.step.signOut'),
        description: getLocaleString(
          'app.locale.help.account.step.signOut.description',
        ),
      },
      {
        icon: CheckCircle2,
        title: getLocaleString('app.locale.help.account.step.deleteAccount'),
        description: getLocaleString(
          'app.locale.help.account.step.deleteAccount.description',
        ),
      },
    ],
    tip: getLocaleString('app.locale.help.account.tip'),
    related: ['privacy', 'billing'],
  },
  {
    id: 'privacy',
    icon: ShieldCheck,
    title: getLocaleString('app.locale.help.privacy'),
    subtitle: getLocaleString('app.locale.help.privacy.subtitle'),
    overview: getLocaleString('app.locale.help.privacy.overview'),
    steps: [
      {
        icon: ShieldCheck,
        title: getLocaleString('app.locale.help.privacy.step.encryptedStorage'),
        description: getLocaleString(
          'app.locale.help.privacy.step.encryptedStorage.description',
        ),
      },
      {
        icon: User,
        title: getLocaleString('app.locale.help.privacy.step.youAreInControl'),
        description: getLocaleString(
          'app.locale.help.privacy.step.youAreInControl.description',
        ),
      },
      {
        icon: BookOpen,
        title: getLocaleString('app.locale.help.privacy.step.noSellingOfData'),
        description: getLocaleString(
          'app.locale.help.privacy.step.noSellingOfData.description',
        ),
      },
      {
        icon: CheckCircle2,
        title: getLocaleString('app.locale.help.privacy.step.deleteAnytime'),
        description: getLocaleString(
          'app.locale.help.privacy.step.deleteAnytime.description',
        ),
      },
    ],
    tip: getLocaleString('app.locale.help.privacy.tip'),
    related: ['account', 'billing'],
  },
  {
    id: 'billing',
    icon: CreditCard,
    title: getLocaleString('app.locale.help.billing'),
    subtitle: getLocaleString('app.locale.help.billing.subtitle'),
    overview: getLocaleString('app.locale.help.billing.overview'),
    steps: [
      {
        icon: Layers,
        title: getLocaleString('app.locale.help.billing.step.chooseAPlan'),
        description: getLocaleString(
          'app.locale.help.billing.step.chooseAPlan.description',
        ),
      },
      {
        icon: CreditCard,
        title: getLocaleString('app.locale.help.billing.step.managePayment'),
        description: getLocaleString(
          'app.locale.help.billing.step.managePayment.description',
        ),
      },
      {
        icon: CheckCircle2,
        title: getLocaleString('app.locale.help.billing.step.cancelAnytime'),
        description: getLocaleString(
          'app.locale.help.billing.step.cancelAnytime.description',
        ),
      },
      {
        icon: User,
        title: getLocaleString('app.locale.help.billing.step.needARefund'),
        description: getLocaleString(
          'app.locale.help.billing.step.needARefund.description',
        ),
      },
    ],
    tip: getLocaleString('app.locale.help.billing.tip'),
    related: ['account', 'privacy'],
  },
];

export const getHelpTopic = (id: HelpTopicId) =>
  HELP_TOPICS.find(topic => topic.id === id);
