import { LandingRoutes } from './LandingRoutes';

export type LandingStackParamList = {
  [LandingRoutes.Landing]: undefined;

  [LandingRoutes.WhatBringsYouHere]: undefined;

  [LandingRoutes.HowLongHasItBeen]: undefined;

  [LandingRoutes.HowAreYouFeeling]: undefined;

  [LandingRoutes.WhatWouldYouLikeHelpWith]: undefined;

  [LandingRoutes.MeetYourAI]: undefined;

  [LandingRoutes.CreateAccount]: undefined;

  [LandingRoutes.Reminder]: undefined;

  [LandingRoutes.RecoveryStartsToday]?: {
    accessToken?: string;
    refreshToken?: string;
  };

  [LandingRoutes.Login]: undefined;

  [LandingRoutes.CreatePassword]: undefined;

  [LandingRoutes.VerifyEmail]: undefined;

  [LandingRoutes.ForgotPassword]: undefined;

  [LandingRoutes.VerifyIdentity]: undefined;

  [LandingRoutes.CreateForgotPassword]?: {
    resetToken?: string;
  };

  [LandingRoutes.Habits]: undefined;
};
