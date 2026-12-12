import type { TutorialDefinition } from '../types/tutorial.types';

export const dailySessionTutorials = {
  question: {
    id: 'daily-session-question',
    version: 1,
    steps: [
      {
        id: 'question-intro',
        target: 'daily-session-question',
        title: 'app.locale.screen.tutorial.yourDailyQuestion',
        description: 'app.locale.screen.tutorial.yourDailyQuestion.description',
        placement: 'bottom',
      },
    ],
  },

  followUp: {
    id: 'daily-session-follow-up',
    version: 1,
    steps: [
      {
        id: 'follow-up-intro',
        target: 'daily-session-follow-up',
        title: 'app.locale.screen.tutorial.yourFollowUpQuestion',
        description:
          'app.locale.screen.tutorial.yourFollowUpQuestion.description',
        placement: 'bottom',
      },
    ],
  },

  mission: {
    id: 'daily-session-mission',
    version: 1,
    steps: [
      {
        id: 'mission-intro',
        target: 'daily-session-mission',
        title: 'app.locale.screen.tutorial.yourDailyMission',
        description: 'app.locale.screen.tutorial.yourDailyMission.description',
        placement: 'top',
      },
    ],
  },

  reflection: {
    id: 'daily-session-reflection',
    version: 1,
    steps: [
      {
        id: 'reflection-intro',
        target: 'daily-session-reflection',
        title: 'app.locale.screen.tutorial.yourDailyReflection',
        description:
          'app.locale.screen.tutorial.yourDailyReflection.description',
        placement: 'top',
      },
    ],
  },
} satisfies Record<string, TutorialDefinition>;
