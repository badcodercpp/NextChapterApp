import React from 'react';
import { act, create, ReactTestRenderer } from 'react-test-renderer';
import { ProgressInsights } from '../ProgressInsights';

const mockRefetch = jest.fn();
const mockOlderDate = new Date();
mockOlderDate.setDate(mockOlderDate.getDate() - 10);
const mockSessions = [
  {
    id: 'one',
    status: 'COMPLETED',
    reflectionId: 'reflection',
    completedAt: new Date().toISOString(),
    missionCompletedAt: new Date().toISOString(),
  },
  {
    id: 'older',
    status: 'COMPLETED',
    reflectionId: 'older-reflection',
    completedAt: mockOlderDate.toISOString(),
    missionCompletedAt: mockOlderDate.toISOString(),
  },
];

jest.mock('@/__generated__/graphql', () => ({
  AchievementType: { SessionCompletion: 'SESSION_COMPLETION' },
  DailySessionStatus: { Completed: 'COMPLETED' },
  useDailySessionHistoryQuery: () => ({
    data: { dailySessionHistory: mockSessions },
    refetch: mockRefetch,
  }),
  useMyJournalEntriesQuery: () => ({ refetch: mockRefetch }),
  useMyAchievementsQuery: () => ({
    data: {
      myAchievements: [
        {
          key: 'first',
          unlocked: true,
          title: 'First Step',
          description: 'Complete your first session.',
        },
        {
          key: 'next',
          type: 'SESSION_COMPLETION',
          unlocked: false,
          title: 'Three Days Strong',
          description: 'Complete 3 sessions.',
          threshold: 3,
        },
        ...Array.from({ length: 6 }, (_, index) => ({
          key: `extra-${index}`,
          type: 'REFLECTION',
          unlocked: false,
          title: `Extra achievement ${index}`,
          description: 'Keep going.',
          threshold: 1,
        })),
      ],
    },
    refetch: mockRefetch,
  }),
  useMoodThisWeekQuery: () => ({
    data: { moodThisWeek: [] },
    refetch: mockRefetch,
  }),
}));
jest.mock('@/components', () => ({
  AppIcon: 'Icon',
  AppMountainArtwork: 'MountainArtwork',
  AppPatternArtwork: 'PatternArtwork',
  AppText: 'Text',
  AppPressable: 'Pressable',
}));
jest.mock('react-native', () => ({
  View: 'View',
  ActivityIndicator: 'ActivityIndicator',
  StyleSheet: { create: (styles: object) => styles },
}));
jest.mock('lucide-react-native', () => ({
  Award: 'Award',
  ChartNoAxesColumnIncreasing: 'ChartNoAxesColumnIncreasing',
  CircleCheck: 'CircleCheck',
  Flame: 'Flame',
  Heart: 'Heart',
  Lock: 'Lock',
  PenLine: 'PenLine',
  Play: 'Play',
  Target: 'Target',
}));
jest.mock('react-native-svg', () => ({
  __esModule: true,
  default: 'Svg',
  Defs: 'Defs',
  LinearGradient: 'LinearGradient',
  Path: 'Path',
  Stop: 'Stop',
}));
jest.mock('uniwind', () => ({ useCSSVariable: () => '#7c3aed' }));
jest.mock('@react-navigation/native', () => ({ useFocusEffect: jest.fn() }));
jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (
      key: string,
      options?: { defaultValue?: string; unlocked?: number; total?: number },
    ) =>
      (options?.defaultValue ?? key)
        .replace('{{unlocked}}', String(options?.unlocked))
        .replace('{{total}}', String(options?.total)),
  }),
}));

test('shows actual activity, earned milestones and the next goal', () => {
  let screen: ReactTestRenderer;
  act(() => {
    screen = create(<ProgressInsights />);
  });
  const output = JSON.stringify(screen!.toJSON());
  expect(output).toContain('Completed sessions');
  expect(output).toContain('1 of 8 unlocked');
  expect(output).toContain('First Step');
  expect(output).toContain('Three Days Strong');
  expect(output).toContain('No moods recorded this week.');
  expect(
    screen!.root.findByProps({ accessibilityLabel: 'Completed sessions: 1' }),
  ).toBeDefined();
  expect(
    screen!.root.findByProps({
      accessibilityLabel: 'Three Days Strong, Locked. Complete 3 sessions.',
    }),
  ).toBeDefined();
  expect(
    screen!.root.findByProps({ accessibilityRole: 'progressbar' }).props
      .accessibilityValue,
  ).toEqual({ min: 0, max: 3, now: 2 });
  act(() => {
    screen!.root
      .findAllByProps({ accessibilityRole: 'button' })[1]
      .props.onPress();
  });
  const selected = screen!.root.findAllByProps({ accessibilityRole: 'button' });
  expect(selected[1].props.accessibilityState.selected).toBe(true);
  expect(
    screen!.root.findByProps({ accessibilityLabel: 'Completed sessions: 2' }),
  ).toBeDefined();
  expect(JSON.stringify(screen!.toJSON())).not.toContain('Extra achievement 5');
  act(() => {
    screen!.root
      .findAllByProps({ accessibilityRole: 'button' })[2]
      .props.onPress();
  });
  expect(JSON.stringify(screen!.toJSON())).toContain('Extra achievement 5');
  expect(
    screen!.root.findAllByProps({ accessibilityRole: 'button' })[2].props
      .accessibilityState.expanded,
  ).toBe(true);
  act(() => screen!.unmount());
});
