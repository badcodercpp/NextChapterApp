import {
  Bed,
  Brain,
  CalendarClock,
  CalendarHeart,
  CalendarRange,
  ClockArrowDown,
  CloudRain,
  EyeOff,
  Flag,
  Heart,
  HeartCrack,
  HeartHandshake,
  HeartMinus,
  Hourglass,
  MessageCircle,
  Moon,
  Omega,
  Repeat,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Sunrise,
} from 'lucide-react-native';
import { Feature, Feeling, Goal, TRecoveryReason, Timeline } from './types';
import {
  RecoveryProgram,
  RecoveryReasonCurrentFeeling,
  RecoveryReasonEndGoal,
  RecoveryReasonTimeline,
} from '@/__generated__/graphql';

import { getLocaleString } from '@/utils';

export const REASONS: TRecoveryReason[] = [
  {
    id: RecoveryProgram.Breakup,
    title: getLocaleString('app.locale.recoveryprogram.breakup.title'),
    description: getLocaleString('app.locale.recoveryprogram.breakup.desc'),
    icon: HeartCrack,
  },
  {
    id: RecoveryProgram.Divorce,
    title: getLocaleString('app.locale.recoveryprogram.divorce.title'),
    description: getLocaleString('app.locale.recoveryprogram.divorce.desc'),
    icon: HeartMinus,
  },
  {
    id: RecoveryProgram.Grief,
    title: getLocaleString('app.locale.recoveryprogram.grief.title'),
    description: getLocaleString('app.locale.recoveryprogram.grief.desc'),
    icon: CloudRain,
  },
  {
    id: RecoveryProgram.Lonely,
    title: getLocaleString('app.locale.recoveryprogram.lonely.title'),
    description: getLocaleString('app.locale.recoveryprogram.lonely.desc'),
    icon: Moon,
  },
  {
    id: RecoveryProgram.Burnout,
    title: getLocaleString('app.locale.recoveryprogram.burnout.title'),
    description: getLocaleString('app.locale.recoveryprogram.burnout.desc'),
    icon: Brain,
  },
  {
    id: RecoveryProgram.Growth,
    title: getLocaleString('app.locale.recoveryprogram.growth.title'),
    description: getLocaleString('app.locale.recoveryprogram.growth.desc'),
    icon: Sparkles,
  },
  {
    id: RecoveryProgram.Habit,
    title: getLocaleString('app.locale.recoveryprogram.habit.title'),
    description: getLocaleString('app.locale.recoveryprogram.habit.desc'),
    icon: Repeat,
  },
  {
    id: RecoveryProgram.Meditation,
    title: getLocaleString('app.locale.recoveryprogram.meditation.title'),
    description: getLocaleString('app.locale.recoveryprogram.meditation.desc'),
    icon: Omega,
  },
  {
    id: RecoveryProgram.Sleep,
    title: getLocaleString('app.locale.recoveryprogram.sleep.title'),
    description: getLocaleString('app.locale.recoveryprogram.sleep.desc'),
    icon: Bed,
  },
];

export const TIMELINES: Timeline[] = [
  {
    id: RecoveryReasonTimeline.Today,
    title: getLocaleString('app.locale.recoveryreasontimeline.today.title'),
    subtitle: getLocaleString('app.locale.recoveryreasontimeline.today.desc'),
    icon: CalendarClock,
    iconColor: 'text-primary',
  },
  {
    id: RecoveryReasonTimeline.Week,
    title: getLocaleString('app.locale.recoveryreasontimeline.week.title'),
    subtitle: getLocaleString('app.locale.recoveryreasontimeline.week.desc'),
    icon: CalendarRange,
    iconColor: 'text-primary',
  },
  {
    id: RecoveryReasonTimeline.Month,
    title: getLocaleString('app.locale.recoveryreasontimeline.month.title'),
    subtitle: getLocaleString('app.locale.recoveryreasontimeline.month.desc'),
    icon: CalendarHeart,
    iconColor: 'text-warning',
  },
  {
    id: RecoveryReasonTimeline.Months,
    title: getLocaleString('app.locale.recoveryreasontimeline.months.title'),
    subtitle: getLocaleString('app.locale.recoveryreasontimeline.months.desc'),
    icon: ClockArrowDown,
    iconColor: 'text-success',
  },
  {
    id: RecoveryReasonTimeline.Year,
    title: getLocaleString('app.locale.recoveryreasontimeline.year.title'),
    subtitle: getLocaleString('app.locale.recoveryreasontimeline.year.desc'),
    icon: Hourglass,
    iconColor: 'text-info',
  },
];

export const FEELINGS: Feeling[] = [
  {
    id: RecoveryReasonCurrentFeeling.Heartbroken,
    title: getLocaleString('app.locale.feelings.heartbroken.title'),
    subtitle: getLocaleString('app.locale.feelings.heartbroken.desc'),
    emoji: '😭',
  },
  {
    id: RecoveryReasonCurrentFeeling.Sad,
    title: getLocaleString('app.locale.feelings.sad.title'),
    subtitle: getLocaleString('app.locale.feelings.sad.desc'),
    emoji: '😔',
  },
  {
    id: RecoveryReasonCurrentFeeling.Angry,
    title: getLocaleString('app.locale.feelings.angry.title'),
    subtitle: getLocaleString('app.locale.feelings.angry.desc'),
    emoji: '😡',
  },
  {
    id: RecoveryReasonCurrentFeeling.Anxious,
    title: getLocaleString('app.locale.feelings.anxious.title'),
    subtitle: getLocaleString('app.locale.feelings.anxious.desc'),
    emoji: '😰',
  },
  {
    id: RecoveryReasonCurrentFeeling.Lonely,
    title: getLocaleString('app.locale.feelings.lonely.title'),
    subtitle: getLocaleString('app.locale.feelings.lonely.desc'),
    emoji: '☹️',
  },
  {
    id: RecoveryReasonCurrentFeeling.Numb,
    title: getLocaleString('app.locale.feelings.numb.title'),
    subtitle: getLocaleString('app.locale.feelings.numb.desc'),
    emoji: '😐',
  },
  {
    id: RecoveryReasonCurrentFeeling.Hopeful,
    title: getLocaleString('app.locale.feelings.hopeful.title'),
    subtitle: getLocaleString('app.locale.feelings.hopeful.desc'),
    emoji: '😊',
  },
  {
    id: RecoveryReasonCurrentFeeling.Grateful,
    title: getLocaleString('app.locale.feelings.grateful.title'),
    subtitle: getLocaleString('app.locale.feelings.grateful.desc'),
    emoji: '🥰',
  },
  {
    id: RecoveryReasonCurrentFeeling.Confident,
    title: getLocaleString('app.locale.feelings.confident.title'),
    subtitle: getLocaleString('app.locale.feelings.confident.desc'),
    emoji: '🙂',
  },
];

export const GOALS: Goal[] = [
  {
    id: RecoveryReasonEndGoal.Overthinking,
    title: getLocaleString(
      'app.locale.recoveryreasonendgoal.overthinking.title',
    ),
    subtitle: getLocaleString(
      'app.locale.recoveryreasonendgoal.overthinking.desc',
    ),
    icon: Brain,
  },
  {
    id: RecoveryReasonEndGoal.Sleep,
    title: getLocaleString('app.locale.recoveryreasonendgoal.sleep.title'),
    subtitle: getLocaleString('app.locale.recoveryreasonendgoal.sleep.desc'),
    icon: Moon,
  },
  {
    id: RecoveryReasonEndGoal.Profile,
    title: getLocaleString('app.locale.recoveryreasonendgoal.profile.title'),
    subtitle: getLocaleString('app.locale.recoveryreasonendgoal.profile.desc'),
    icon: EyeOff,
  },
  {
    id: RecoveryReasonEndGoal.Confidence,
    title: getLocaleString('app.locale.recoveryreasonendgoal.confidence.title'),
    subtitle: getLocaleString(
      'app.locale.recoveryreasonendgoal.confidence.desc',
    ),
    icon: Shield,
  },
  {
    id: RecoveryReasonEndGoal.Heal,
    title: getLocaleString('app.locale.recoveryreasonendgoal.heal.title'),
    subtitle: getLocaleString('app.locale.recoveryreasonendgoal.heal.desc'),
    icon: HeartHandshake,
  },
  {
    id: RecoveryReasonEndGoal.MoveOn,
    title: getLocaleString('app.locale.recoveryreasonendgoal.moveon.title'),
    subtitle: getLocaleString('app.locale.recoveryreasonendgoal.moveon.desc'),
    icon: Flag,
  },
  {
    id: RecoveryReasonEndGoal.Motivation,
    title: getLocaleString('app.locale.recoveryreasonendgoal.motivation.title'),
    subtitle: getLocaleString(
      'app.locale.recoveryreasonendgoal.motivation.desc',
    ),
    icon: Sunrise,
  },
  {
    id: RecoveryReasonEndGoal.Habit,
    title: getLocaleString('app.locale.recoveryreasonendgoal.habit.title'),
    subtitle: getLocaleString('app.locale.recoveryreasonendgoal.habit.desc'),
    icon: Repeat,
  },
  {
    id: RecoveryReasonEndGoal.Meditation,
    title: getLocaleString('app.locale.recoveryreasonendgoal.meditation.title'),
    subtitle: getLocaleString(
      'app.locale.recoveryreasonendgoal.meditation.desc',
    ),
    icon: Omega,
  },
];

export const FEATURES: Feature[] = [
  {
    id: 'judgement',
    title: getLocaleString('app.locale.appaifeature.judgement.title'),
    description: getLocaleString('app.locale.appaifeature.judgement.desc'),
    icon: MessageCircle,
  },
  {
    id: 'always',
    title: getLocaleString('app.locale.appaifeature.always.title'),
    description: getLocaleString('app.locale.appaifeature.always.desc'),
    icon: Heart,
  },
  {
    id: 'personalized',
    title: getLocaleString('app.locale.appaifeature.personalized.title'),
    description: getLocaleString('app.locale.appaifeature.personalized.desc'),
    icon: Star,
  },
  {
    id: 'privacy',
    title: getLocaleString('app.locale.appaifeature.privacy.title'),
    description: getLocaleString('app.locale.appaifeature.privacy.desc'),
    icon: ShieldCheck,
  },
];
