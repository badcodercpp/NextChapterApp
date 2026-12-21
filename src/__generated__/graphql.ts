/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
import { api } from '@/api/baseApi';
/** Access Level */
export enum AccessLevel {
  FreeExpired = 'FREE_EXPIRED',
  FreeTrial = 'FREE_TRIAL',
  Premium = 'PREMIUM'
}

export enum AchievementType {
  MissionCompletion = 'MISSION_COMPLETION',
  Question = 'QUESTION',
  RecoveryScore = 'RECOVERY_SCORE',
  Reflection = 'REFLECTION',
  SessionCompletion = 'SESSION_COMPLETION'
}

export enum AiChatMessageStatus {
  Completed = 'COMPLETED',
  Failed = 'FAILED',
  Pending = 'PENDING',
  Streaming = 'STREAMING'
}

export enum AiChatRole {
  Assistant = 'ASSISTANT',
  User = 'USER'
}

/** Application language preference */
export enum ApplicationLanguage {
  AsIn = 'AsIn',
  BgcIn = 'BgcIn',
  BhoIn = 'BhoIn',
  BnIn = 'BnIn',
  EnIn = 'EnIn',
  EnUs = 'EnUs',
  GuIn = 'GuIn',
  HiIn = 'HiIn',
  KnIn = 'KnIn',
  KokIn = 'KokIn',
  MaiIn = 'MaiIn',
  MlIn = 'MlIn',
  MrIn = 'MrIn',
  OrIn = 'OrIn',
  PaIn = 'PaIn',
  SaIn = 'SaIn',
  TaIn = 'TaIn',
  TeIn = 'TeIn'
}

/** Application theme preference */
export enum ApplicationTheme {
  Dark = 'Dark',
  Light = 'Light',
  Ocean = 'Ocean'
}

/** Auth Provider */
export enum AuthProvider {
  Apple = 'APPLE',
  Email = 'EMAIL',
  Google = 'GOOGLE'
}

/** Conversation Role */
export enum ConversationRole {
  Assistant = 'ASSISTANT',
  User = 'USER'
}

export type CreateJournalEntryInput = {
  content: string;
  mood?: RecoveryReasonCurrentFeeling | null | undefined;
  title: string;
};

export type CreatePurchaseInput = {
  planId: string | number;
};

export type CreateReflectionInput = {
  action?: string | null | undefined;
  feeling?: string | null | undefined;
  need?: string | null | undefined;
  realization?: string | null | undefined;
  userMessage?: string | null | undefined;
};

export enum DailySessionStatus {
  Completed = 'COMPLETED',
  InProgress = 'IN_PROGRESS',
  NotStarted = 'NOT_STARTED',
  Skipped = 'SKIPPED'
}

export enum DailySessionStep {
  Completed = 'COMPLETED',
  FollowUp = 'FOLLOW_UP',
  Mission = 'MISSION',
  Question = 'QUESTION',
  Reflection = 'REFLECTION',
  Start = 'START'
}

export type DeviceInfoInput = {
  appVersion?: string | null | undefined;
  deviceId: string;
  deviceName: string;
  deviceType: DeviceType;
  ipAddress?: string | null | undefined;
  platform: DevicePlatform;
  userAgent?: string | null | undefined;
};

/** Device Platform */
export enum DevicePlatform {
  Android = 'ANDROID',
  Ios = 'IOS',
  Web = 'WEB'
}

/** Device Type */
export enum DeviceType {
  Desktop = 'DESKTOP',
  Handset = 'HANDSET',
  Phone = 'PHONE',
  Tablet = 'TABLET'
}

export type FollowUpInput = {
  answer: string;
  questionHistoryId: string | number;
};

/** User gender */
export enum Gender {
  Female = 'FEMALE',
  Male = 'MALE',
  Other = 'OTHER',
  PreferNotToSay = 'PREFER_NOT_TO_SAY'
}

export type GoogleLoginInput = {
  appVersion?: string | null | undefined;
  deviceId: string;
  deviceName: string;
  deviceType: DeviceType;
  idToken: string;
  ipAddress?: string | null | undefined;
  platform: DevicePlatform;
  userAgent?: string | null | undefined;
};

export type GoogleRegisterInput = {
  appVersion?: string | null | undefined;
  authProvider?: AuthProvider | null | undefined;
  deviceId: string;
  deviceName: string;
  deviceType: DeviceType;
  displayName?: string | null | undefined;
  gender?: Gender | null | undefined;
  habits?: Array<RecoveryReasonHabit> | null | undefined;
  howAreYouFeeling?: Array<RecoveryReasonCurrentFeeling>;
  howLongHasItBeen?: RecoveryReasonTimeline;
  idToken: string;
  ipAddress?: string | null | undefined;
  platform: DevicePlatform;
  userAgent?: string | null | undefined;
  whatBringsYouHere?: RecoveryProgram;
  whatWouldYouLikeHelpWith?: Array<RecoveryReasonEndGoal>;
};

/** Journey Status */
export enum JourneyStatus {
  Active = 'ACTIVE',
  Completed = 'COMPLETED',
  Paused = 'PAUSED'
}

export type LoginInput = {
  appVersion?: string | null | undefined;
  deviceId: string;
  deviceName: string;
  deviceType: DeviceType;
  email: string;
  ipAddress?: string | null | undefined;
  password: string;
  platform: DevicePlatform;
  userAgent?: string | null | undefined;
};

/** Mission Category */
export enum MissionCategory {
  Acceptance = 'ACCEPTANCE',
  Boundaries = 'BOUNDARIES',
  Connection = 'CONNECTION',
  EmotionalHealing = 'EMOTIONAL_HEALING',
  Growth = 'GROWTH',
  Habits = 'HABITS',
  Purpose = 'PURPOSE',
  SelfWorth = 'SELF_WORTH'
}

/** Mission Difficulty */
export enum MissionDifficulty {
  Easy = 'EASY',
  Hard = 'HARD',
  Medium = 'MEDIUM'
}

/** Mission Impact */
export enum MissionImpact {
  High = 'HIGH',
  Low = 'LOW',
  Medium = 'MEDIUM'
}

/** Mission Status */
export enum MissionStatus {
  Active = 'ACTIVE',
  Completed = 'COMPLETED',
  Started = 'STARTED'
}

/** Mission Time */
export enum MissionTime {
  Afternoon = 'AFTERNOON',
  AllDay = 'ALL_DAY',
  Anytime = 'ANYTIME',
  Evening = 'EVENING',
  Morning = 'MORNING'
}

/** Plan Status */
export enum PlanStatus {
  Active = 'ACTIVE',
  Draft = 'DRAFT',
  Inactive = 'INACTIVE'
}

/** Purchase Status */
export enum PurchaseStatus {
  Created = 'CREATED',
  Failed = 'FAILED',
  Pending = 'PENDING',
  Processing = 'PROCESSING',
  Refunded = 'REFUNDED',
  Success = 'SUCCESS'
}

/** Question Status */
export enum QuestionStatus {
  Active = 'ACTIVE',
  Completed = 'COMPLETED'
}

/** Recovery Phase */
export enum RecoveryPhase {
  Acceptance = 'ACCEPTANCE',
  Growth = 'GROWTH',
  Rebuild = 'REBUILD',
  Stabilize = 'STABILIZE'
}

/** Recovery Program */
export enum RecoveryProgram {
  Breakup = 'BREAKUP',
  Burnout = 'BURNOUT',
  Divorce = 'DIVORCE',
  Grief = 'GRIEF',
  Growth = 'GROWTH',
  Habit = 'HABIT',
  Lonely = 'LONELY',
  Meditation = 'MEDITATION',
  Sleep = 'SLEEP'
}

/** Recovery Reason Current Feeling */
export enum RecoveryReasonCurrentFeeling {
  Angry = 'Angry',
  Anxious = 'Anxious',
  Confident = 'Confident',
  Grateful = 'Grateful',
  Heartbroken = 'Heartbroken',
  Hopeful = 'Hopeful',
  Lonely = 'Lonely',
  Numb = 'Numb',
  Sad = 'Sad'
}

/** Recovery Reason End Goal */
export enum RecoveryReasonEndGoal {
  Confidence = 'Confidence',
  Habit = 'Habit',
  Heal = 'Heal',
  Meditation = 'Meditation',
  Motivation = 'Motivation',
  MoveOn = 'MoveOn',
  Overthinking = 'Overthinking',
  Profile = 'Profile',
  Sleep = 'Sleep'
}

/** Recovery Reason Habit */
export enum RecoveryReasonHabit {
  Alcohol = 'ALCOHOL',
  Drugs = 'DRUGS',
  EmotionalEating = 'EMOTIONAL_EATING',
  Gambling = 'GAMBLING',
  Gaming = 'GAMING',
  ImpulseSpending = 'IMPULSE_SPENDING',
  Lying = 'LYING',
  NailBiting = 'NAIL_BITING',
  Other = 'OTHER',
  Overeating = 'OVEREATING',
  PhoneAddiction = 'PHONE_ADDICTION',
  Pornography = 'PORNOGRAPHY',
  Procrastination = 'PROCRASTINATION',
  Smoking = 'SMOKING',
  SocialMedia = 'SOCIAL_MEDIA'
}

/** Recovery Reason Timeline */
export enum RecoveryReasonTimeline {
  Month = 'Month',
  Months = 'Months',
  Today = 'Today',
  Week = 'Week',
  Year = 'Year'
}

/** Recovery Trend */
export enum RecoveryTrend {
  Down = 'DOWN',
  Unchanged = 'UNCHANGED',
  Up = 'UP'
}

export type RefreshTokenInput = {
  refreshToken: string;
};

export type RegisterInput = {
  appVersion?: string | null | undefined;
  authProvider?: AuthProvider | null | undefined;
  deviceId: string;
  deviceName: string;
  deviceType: DeviceType;
  displayName: string;
  email: string;
  gender?: Gender | null | undefined;
  habits?: Array<RecoveryReasonHabit> | null | undefined;
  howAreYouFeeling?: Array<RecoveryReasonCurrentFeeling>;
  howLongHasItBeen?: RecoveryReasonTimeline;
  ipAddress?: string | null | undefined;
  password: string;
  platform: DevicePlatform;
  referralCode?: string | null | undefined;
  userAgent?: string | null | undefined;
  whatBringsYouHere?: RecoveryProgram;
  whatWouldYouLikeHelpWith?: Array<RecoveryReasonEndGoal>;
};

export type RequestForgotPasswordInput = {
  email: string;
};

export type ResendEmailOtpInput = {
  /** Registered email address */
  email: string;
};

export type ResetForgottenPasswordInput = {
  newPassword: string;
  resetToken: string;
};

export type SendAiChatMessageInput = {
  message: string;
};

export type SetDailySessionMoodsInput = {
  moods: Array<RecoveryReasonCurrentFeeling>;
};

export type StartJourneyInput = {
  program?: RecoveryProgram | null | undefined;
};

export type UpdateApplicationMetadataInput = {
  language?: ApplicationLanguage | null | undefined;
  theme?: ApplicationTheme | null | undefined;
};

export type UpdateDailySessionStepInput = {
  step: DailySessionStep;
};

export type UpdateJournalEntryInput = {
  content?: string | null | undefined;
  mood?: RecoveryReasonCurrentFeeling | null | undefined;
  title?: string | null | undefined;
};

export type UpdateProfileInput = {
  avatarUrl?: string | null | undefined;
  bio?: string | null | undefined;
  displayName?: string | null | undefined;
  dob?: string | null | undefined;
  gender?: Gender | null | undefined;
  locale?: string | null | undefined;
  locationLat?: string | null | undefined;
  locationLong?: string | null | undefined;
  locationName?: string | null | undefined;
  phone?: string | null | undefined;
  timezone?: string | null | undefined;
};

/** User Role */
export enum UserRole {
  Admin = 'ADMIN',
  User = 'USER'
}

/** Profile fields updated by the user */
export enum UserUpdatedField {
  AvatarUrl = 'AvatarUrl',
  Bio = 'Bio',
  DisplayName = 'DisplayName',
  Dob = 'Dob',
  Gender = 'Gender',
  Locale = 'Locale',
  LocationLat = 'LocationLat',
  LocationLong = 'LocationLong',
  LocationName = 'LocationName',
  Phone = 'Phone',
  Timezone = 'Timezone'
}

export type VerifyChangePasswordOtpInput = {
  currentPassword: string;
  newPassword: string;
  otp: string;
};

export type VerifyEmailOtpInput = {
  appVersion?: string | null | undefined;
  deviceId: string;
  deviceName: string;
  deviceType: DeviceType;
  /** Registered email address */
  email: string;
  ipAddress?: string | null | undefined;
  /** One-time password */
  otp: string;
  platform: DevicePlatform;
  userAgent?: string | null | undefined;
};

export type VerifyForgotPasswordOtpInput = {
  email: string;
  otp: string;
};

export type VerifyPurchasePaymentInput = {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
};

export type ActivateUserMutationVariables = Exact<{ [key: string]: never; }>;


export type ActivateUserMutation = { activateUser: boolean };

export type AdvanceJourneyDayMutationVariables = Exact<{ [key: string]: never; }>;


export type AdvanceJourneyDayMutation = { advanceJourneyDay: { id: string, currentDay: number, phase: RecoveryPhase, status: JourneyStatus, currentRecoveryScore: number, startedAt: unknown } };

export type CompleteDailySessionMutationVariables = Exact<{ [key: string]: never; }>;


export type CompleteDailySessionMutation = { completeDailySession: { id: string, userId: string, journeyId: string, missionId: string, questionHistoryId: string | null, reflectionId: string | null, day: number, status: DailySessionStatus, currentStep: DailySessionStep, startMoods: Array<RecoveryReasonCurrentFeeling>, endMoods: Array<RecoveryReasonCurrentFeeling>, startedAt: unknown, missionCompletedAt: unknown, completedAt: unknown, createdAt: unknown, updatedAt: unknown } };

export type CompleteJourneyMutationVariables = Exact<{ [key: string]: never; }>;


export type CompleteJourneyMutation = { completeJourney: { id: string, status: JourneyStatus, currentDay: number, currentRecoveryScore: number, completedAt: unknown, updatedAt: unknown } };

export type CompleteMissionMutationVariables = Exact<{ [key: string]: never; }>;


export type CompleteMissionMutation = { completeMission: { id: string, day: number, status: DailySessionStatus, currentStep: DailySessionStep, missionCompletedAt: unknown } };

export type CreateJournalEntryMutationVariables = Exact<{
  input: CreateJournalEntryInput;
}>;


export type CreateJournalEntryMutation = { createJournalEntry: { id: string, day: number, title: string, content: string, mood: RecoveryReasonCurrentFeeling | null, entryDate: unknown, createdAt: unknown, updatedAt: unknown } };

export type CreatePurchaseMutationVariables = Exact<{
  input: CreatePurchaseInput;
}>;


export type CreatePurchaseMutation = { createPurchase: { razorpayOrderId: string, amount: number, currency: string, keyId: string, purchase: { id: string, planId: string, planName: string, durationDays: number, amount: number, currency: string, status: PurchaseStatus, razorpayOrderId: string | null, createdAt: unknown } } };

export type DeactivateUserMutationVariables = Exact<{ [key: string]: never; }>;


export type DeactivateUserMutation = { deactivateUser: boolean };

export type DeleteJournalEntryMutationVariables = Exact<{
  id: string;
}>;


export type DeleteJournalEntryMutation = { deleteJournalEntry: boolean };

export type FollowUpMutationVariables = Exact<{
  input: FollowUpInput;
}>;


export type FollowUpMutation = { followUp: { id: string, status: QuestionStatus, conversation: Array<{ role: ConversationRole, content: string | null, reflection: string | null, insight: string | null, question: string | null, summary: string | null, createdAt: unknown }> } };

export type GenerateReflectionMutationVariables = Exact<{ [key: string]: never; }>;


export type GenerateReflectionMutation = { generateReflection: { realization: string | null, feeling: string | null, need: string | null, action: string | null } };

export type LogoutMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutMutation = { logout: boolean };

export type LogoutAllMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutAllMutation = { logoutAll: boolean };

export type PauseJourneyMutationVariables = Exact<{ [key: string]: never; }>;


export type PauseJourneyMutation = { pauseJourney: { id: string, status: JourneyStatus, currentDay: number, currentRecoveryScore: number, pausedAt: unknown, updatedAt: unknown } };

export type PrepareAiChatMessageMutationVariables = Exact<{
  input: SendAiChatMessageInput;
}>;


export type PrepareAiChatMessageMutation = { prepareAiChatMessage: { streamId: string, userMessage: { id: string, role: AiChatRole, content: string, quickReplies: Array<string>, status: AiChatMessageStatus, createdAt: unknown }, aiMessage: { id: string, role: AiChatRole, content: string, quickReplies: Array<string>, status: AiChatMessageStatus, createdAt: unknown } } };

export type RefreshTokenMutationVariables = Exact<{
  input: RefreshTokenInput;
}>;


export type RefreshTokenMutation = { refreshToken: { accessToken: string, refreshToken: string } };

export type RequestChangePasswordOtpMutationVariables = Exact<{ [key: string]: never; }>;


export type RequestChangePasswordOtpMutation = { requestChangePasswordOtp: boolean };

export type ResumeJourneyMutationVariables = Exact<{ [key: string]: never; }>;


export type ResumeJourneyMutation = { resumeJourney: { id: string, status: JourneyStatus, currentDay: number, currentRecoveryScore: number, pausedAt: unknown, updatedAt: unknown } };

export type SendAiChatMessageMutationVariables = Exact<{
  input: SendAiChatMessageInput;
}>;


export type SendAiChatMessageMutation = { sendAiChatMessage: { userMessage: { id: string, role: AiChatRole, content: string, quickReplies: Array<string>, createdAt: unknown }, aiMessage: { id: string, role: AiChatRole, content: string, quickReplies: Array<string>, createdAt: unknown } } };

export type SetDailySessionEndMoodsMutationVariables = Exact<{
  input: SetDailySessionMoodsInput;
}>;


export type SetDailySessionEndMoodsMutation = { setDailySessionEndMoods: { id: string, userId: string, journeyId: string, missionId: string, questionHistoryId: string | null, reflectionId: string | null, day: number, status: DailySessionStatus, currentStep: DailySessionStep, startMoods: Array<RecoveryReasonCurrentFeeling>, endMoods: Array<RecoveryReasonCurrentFeeling>, startedAt: unknown, missionCompletedAt: unknown, completedAt: unknown, createdAt: unknown, updatedAt: unknown } };

export type SetDailySessionStartMoodsMutationVariables = Exact<{
  input: SetDailySessionMoodsInput;
}>;


export type SetDailySessionStartMoodsMutation = { setDailySessionStartMoods: { id: string, userId: string, journeyId: string, missionId: string, questionHistoryId: string | null, reflectionId: string | null, day: number, status: DailySessionStatus, currentStep: DailySessionStep, startMoods: Array<RecoveryReasonCurrentFeeling>, endMoods: Array<RecoveryReasonCurrentFeeling>, startedAt: unknown, missionCompletedAt: unknown, completedAt: unknown, createdAt: unknown, updatedAt: unknown } };

export type StartAiChatMessageMutationVariables = Exact<{
  messageId: string | number;
  streamId: string;
}>;


export type StartAiChatMessageMutation = { startAiChatMessage: boolean };

export type StartDailySessionMutationVariables = Exact<{ [key: string]: never; }>;


export type StartDailySessionMutation = { startDailySession: { id: string, userId: string, journeyId: string, missionId: string, questionHistoryId: string | null, reflectionId: string | null, day: number, status: DailySessionStatus, currentStep: DailySessionStep, startMoods: Array<RecoveryReasonCurrentFeeling>, endMoods: Array<RecoveryReasonCurrentFeeling>, startedAt: unknown, missionCompletedAt: unknown, completedAt: unknown, createdAt: unknown, updatedAt: unknown } };

export type StartJourneyMutationVariables = Exact<{
  input: StartJourneyInput;
}>;


export type StartJourneyMutation = { startJourney: { id: string, userId: string, program: RecoveryProgram, status: JourneyStatus, currentDay: number, currentRecoveryScore: number, startedAt: unknown, pausedAt: unknown, completedAt: unknown, createdAt: unknown, updatedAt: unknown } };

export type StartMissionMutationVariables = Exact<{ [key: string]: never; }>;


export type StartMissionMutation = { startMission: { id: string, day: number, status: DailySessionStatus, currentStep: DailySessionStep, missionCompletedAt: unknown } };

export type UpdateApplicationMetadataMutationVariables = Exact<{
  input: UpdateApplicationMetadataInput;
}>;


export type UpdateApplicationMetadataMutation = { updateApplicationMetadata: { id: string, theme: ApplicationTheme, language: ApplicationLanguage, createdAt: unknown, updatedAt: unknown } };

export type UpdateDailySessionStepMutationVariables = Exact<{
  input: UpdateDailySessionStepInput;
}>;


export type UpdateDailySessionStepMutation = { updateDailySessionStep: { id: string, userId: string, journeyId: string, missionId: string, questionHistoryId: string | null, reflectionId: string | null, day: number, status: DailySessionStatus, currentStep: DailySessionStep, startMoods: Array<RecoveryReasonCurrentFeeling>, endMoods: Array<RecoveryReasonCurrentFeeling>, startedAt: unknown, missionCompletedAt: unknown, completedAt: unknown, createdAt: unknown, updatedAt: unknown } };

export type UpdateJournalEntryMutationVariables = Exact<{
  id: string;
  input: UpdateJournalEntryInput;
}>;


export type UpdateJournalEntryMutation = { updateJournalEntry: { id: string, day: number, title: string, content: string, mood: RecoveryReasonCurrentFeeling | null, entryDate: unknown, createdAt: unknown, updatedAt: unknown } };

export type UpdateProfileMutationVariables = Exact<{
  input: UpdateProfileInput;
}>;


export type UpdateProfileMutation = { updateProfile: { updatedFields: Array<UserUpdatedField>, user: { id: string, email: string, displayName: string, gender: Gender | null, role: UserRole | null, emailVerified: boolean, isActive: boolean, avatarUrl: string | null, bio: string | null, phone: string | null, dob: string | null, locationName: string | null, locationLat: string | null, locationLong: string | null, timezone: string | null, locale: string | null, createdAt: unknown, updatedAt: unknown, whatBringsYouHere: RecoveryProgram, howLongHasItBeen: RecoveryReasonTimeline, howAreYouFeeling: Array<RecoveryReasonCurrentFeeling>, whatWouldYouLikeHelpWith: Array<RecoveryReasonEndGoal> } } };

export type UpdateReflectionMutationVariables = Exact<{
  input: CreateReflectionInput;
}>;


export type UpdateReflectionMutation = { updateReflection: { id: string, userId: string, journeyId: string, missionId: string, questionHistoryId: string, realization: string | null, feeling: string | null, need: string | null, action: string | null, userMessage: string | null, completedAt: unknown, createdAt: unknown, updatedAt: unknown } };

export type UploadSingleFilesMutationVariables = Exact<{
  file: unknown;
}>;


export type UploadSingleFilesMutation = { uploadSingleFiles: { url: string, format: string, folder: string, width: number, height: number, bytes: number, asset_id: string, public_id: string } };

export type VerifyChangePasswordOtpMutationVariables = Exact<{
  input: VerifyChangePasswordOtpInput;
}>;


export type VerifyChangePasswordOtpMutation = { verifyChangePasswordOtp: boolean };

export type VerifyPurchasePaymentMutationVariables = Exact<{
  input: VerifyPurchasePaymentInput;
}>;


export type VerifyPurchasePaymentMutation = { verifyPurchasePayment: { id: string, planId: string, planName: string, durationDays: number, amount: number, currency: string, status: PurchaseStatus, razorpayPaymentId: string | null, paidAt: unknown, createdAt: unknown } };

export type GoogleLoginMutationVariables = Exact<{
  input: GoogleLoginInput;
}>;


export type GoogleLoginMutation = { googleLogin: { accessToken: string, refreshToken: string } };

export type GoogleRegisterMutationVariables = Exact<{
  input: GoogleRegisterInput;
}>;


export type GoogleRegisterMutation = { googleRegister: { accessToken: string, refreshToken: string } };

export type LoginMutationVariables = Exact<{
  input: LoginInput;
}>;


export type LoginMutation = { login: { accessToken: string, refreshToken: string } };

export type RegisterMutationVariables = Exact<{
  input: RegisterInput;
}>;


export type RegisterMutation = { register: boolean };

export type RequestForgotPasswordOtpMutationVariables = Exact<{
  input: RequestForgotPasswordInput;
}>;


export type RequestForgotPasswordOtpMutation = { requestForgotPasswordOtp: boolean };

export type ResendEmailVerificationOtpMutationVariables = Exact<{
  input: ResendEmailOtpInput;
}>;


export type ResendEmailVerificationOtpMutation = { resendEmailVerificationOtp: boolean };

export type ResetForgottenPasswordMutationVariables = Exact<{
  input: ResetForgottenPasswordInput;
}>;


export type ResetForgottenPasswordMutation = { resetForgottenPassword: boolean };

export type VerifyEmailOtpMutationVariables = Exact<{
  input: VerifyEmailOtpInput;
}>;


export type VerifyEmailOtpMutation = { verifyEmailOtp: { accessToken: string, refreshToken: string } };

export type VerifyForgotPasswordOtpMutationVariables = Exact<{
  input: VerifyForgotPasswordOtpInput;
}>;


export type VerifyForgotPasswordOtpMutation = { verifyForgotPasswordOtp: { resetToken: string } };

export type ActiveDailySessionQueryVariables = Exact<{ [key: string]: never; }>;


export type ActiveDailySessionQuery = { activeDailySession: { id: string, userId: string, journeyId: string, missionId: string, questionHistoryId: string | null, reflectionId: string | null, day: number, status: DailySessionStatus, currentStep: DailySessionStep, startMoods: Array<RecoveryReasonCurrentFeeling>, endMoods: Array<RecoveryReasonCurrentFeeling>, startedAt: unknown, missionCompletedAt: unknown, completedAt: unknown, createdAt: unknown, updatedAt: unknown } | null };

export type ActiveJourneyQueryVariables = Exact<{ [key: string]: never; }>;


export type ActiveJourneyQuery = { activeJourney: { id: string, userId: string, program: RecoveryProgram, status: JourneyStatus, currentDay: number, currentRecoveryScore: number, startedAt: unknown, pausedAt: unknown, completedAt: unknown, createdAt: unknown, updatedAt: unknown } | null };

export type ApplicationConfigQueryVariables = Exact<{ [key: string]: never; }>;


export type ApplicationConfigQuery = { applicationConfig: { id: string, totalProgramDays: number, aiCoachName: string, aiCoachMessage: string, profileSummaryStatusText: string, profileSummaryQuote: string, createdAt: unknown, updatedAt: unknown } };

export type ApplicationMetadataQueryVariables = Exact<{ [key: string]: never; }>;


export type ApplicationMetadataQuery = { applicationMetadata: { id: string, theme: ApplicationTheme, language: ApplicationLanguage, createdAt: unknown, updatedAt: unknown } };

export type AvailablePlansQueryVariables = Exact<{ [key: string]: never; }>;


export type AvailablePlansQuery = { availablePlans: Array<{ id: string, code: string, name: string, durationDays: number, baseAmount: number, discountPercentage: number, discountAmount: number, payableAmount: number, currency: string, status: PlanStatus, sortOrder: number, pricePerDay: number, discountPerDay: number }> };

export type CompletedMissionHistoryQueryVariables = Exact<{ [key: string]: never; }>;


export type CompletedMissionHistoryQuery = { completedMissionHistory: Array<{ id: string, day: number, completedAt: unknown, mission: { id: string, day: number, title: string, description: string, overview: string, reminder: string, category: MissionCategory, difficulty: MissionDifficulty, impact: MissionImpact, time: MissionTime, steps: Array<{ order: number, title: string, description: string }> } }> };

export type CurrentSessionReflectionQueryVariables = Exact<{ [key: string]: never; }>;


export type CurrentSessionReflectionQuery = { currentSessionReflection: { id: string, userId: string, journeyId: string, missionId: string, questionHistoryId: string, realization: string | null, feeling: string | null, need: string | null, action: string | null, userMessage: string | null, completedAt: unknown, createdAt: unknown, updatedAt: unknown } | null };

export type DailySessionHistoryQueryVariables = Exact<{ [key: string]: never; }>;


export type DailySessionHistoryQuery = { dailySessionHistory: Array<{ id: string, status: DailySessionStatus, reflectionId: string | null, missionCompletedAt: unknown, completedAt: unknown }> };

export type DailySessionHistoryByDayQueryVariables = Exact<{
  day: number;
}>;


export type DailySessionHistoryByDayQuery = { dailySessionHistoryByDay: { id: string, day: number, createdAt: unknown, dailySession: { id: string, userId: string, journeyId: string, missionId: string, questionHistoryId: string | null, day: number, status: DailySessionStatus, currentStep: DailySessionStep, startMoods: Array<RecoveryReasonCurrentFeeling>, endMoods: Array<RecoveryReasonCurrentFeeling>, reflectionId: string | null, startedAt: unknown, missionCompletedAt: unknown, completedAt: unknown, createdAt: unknown, updatedAt: unknown }, question: { id: string, journeyId: string, missionId: string, day: number, status: QuestionStatus, askedAt: unknown, answeredAt: unknown, createdAt: unknown, updatedAt: unknown, conversation: Array<{ role: ConversationRole, content: string | null, reflection: string | null, insight: string | null, question: string | null, summary: string | null, createdAt: unknown }> } | null, mission: { id: string, journeyId: string, day: number, title: string, description: string, overview: string, reminder: string, category: MissionCategory, difficulty: MissionDifficulty, impact: MissionImpact, time: MissionTime, createdAt: unknown, updatedAt: unknown, startedAt: unknown, completedAt: unknown, steps: Array<{ title: string, description: string }> } | null, reflection: { id: string, userId: string, journeyId: string, missionId: string, questionHistoryId: string, realization: string | null, feeling: string | null, need: string | null, action: string | null, completedAt: unknown, createdAt: unknown, updatedAt: unknown } | null } | null };

export type GetRecoveryScoreTrendForLastNDayQueryVariables = Exact<{
  days: number;
}>;


export type GetRecoveryScoreTrendForLastNDayQuery = { getRecoveryScoreTrendForLastNDay: Array<{ assessmentId: string | null, day: number, score: number | null, previousScore: number | null, scoreChange: number | null, trend: RecoveryTrend | null, createdAt: unknown }> };

export type JournalEntryQueryVariables = Exact<{
  id: string;
}>;


export type JournalEntryQuery = { journalEntry: { id: string, day: number, title: string, content: string, mood: RecoveryReasonCurrentFeeling | null, entryDate: unknown, createdAt: unknown, updatedAt: unknown } };

export type LatestAiChatMessageQueryVariables = Exact<{ [key: string]: never; }>;


export type LatestAiChatMessageQuery = { latestAiChatMessage: { id: string, role: AiChatRole, content: string, quickReplies: Array<string>, createdAt: unknown } | null };

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export type MeQuery = { me: { id: string, email: string, displayName: string, gender: Gender | null, avatarUrl: string | null, bio: string | null, phone: string | null, dob: string | null, locationName: string | null, locationLat: string | null, locationLong: string | null, timezone: string | null, locale: string | null, emailVerified: boolean, isActive: boolean, createdAt: unknown, updatedAt: unknown, whatBringsYouHere: RecoveryProgram, howLongHasItBeen: RecoveryReasonTimeline, howAreYouFeeling: Array<RecoveryReasonCurrentFeeling>, whatWouldYouLikeHelpWith: Array<RecoveryReasonEndGoal>, habits: Array<RecoveryReasonHabit> | null } };

export type MissionHistoryQueryVariables = Exact<{
  journeyId: string | number;
}>;


export type MissionHistoryQuery = { missionHistory: Array<{ id: string, journeyId: string, day: number, title: string, description: string, overview: string, reminder: string, category: MissionCategory, difficulty: MissionDifficulty, impact: MissionImpact, time: MissionTime, createdAt: unknown, updatedAt: unknown, steps: Array<{ order: number, title: string, description: string }> }> };

export type MoodThisWeekQueryVariables = Exact<{ [key: string]: never; }>;


export type MoodThisWeekQuery = { moodThisWeek: Array<{ dailySessionId: string | null, day: number, date: unknown, startMoods: Array<RecoveryReasonCurrentFeeling>, endMoods: Array<RecoveryReasonCurrentFeeling>, startMoodAverage: number, endMoodAverage: number }> };

export type MotivationalMessageQueryVariables = Exact<{ [key: string]: never; }>;


export type MotivationalMessageQuery = { motivationalMessage: { id: string, title: string, description: string } };

export type MyAccessQueryVariables = Exact<{ [key: string]: never; }>;


export type MyAccessQuery = { myAccess: { id: string, level: AccessLevel, canAccessDailySessions: boolean, assistantMessagesPerDay: number | null, assistantMessagesUsed: number, assistantMessagesRemaining: number | null, trialJourneyId: string | null, trialStatus: string | null, trialStartedAt: unknown, trialExpiredAt: unknown, premiumTotalDays: number, premiumConsumedDays: number, premiumRemainingDays: number, premiumPlanName: string | null, premiumPlanId: string | null, createdAt: unknown, updatedAt: unknown } };

export type MyAchievementsQueryVariables = Exact<{ [key: string]: never; }>;


export type MyAchievementsQuery = { myAchievements: Array<{ id: string | null, key: string, type: AchievementType, title: string, description: string, threshold: number, icon: string, unlocked: boolean, unlockedAt: unknown }> };

export type MyAiChatConversationsQueryVariables = Exact<{ [key: string]: never; }>;


export type MyAiChatConversationsQuery = { myAiChatConversations: Array<{ id: string, title: string, createdAt: unknown, updatedAt: unknown, messages: Array<{ id: string, role: AiChatRole, content: string, quickReplies: Array<string>, createdAt: unknown }> }> };

export type MyJournalEntriesQueryVariables = Exact<{ [key: string]: never; }>;


export type MyJournalEntriesQuery = { myJournalEntries: Array<{ id: string, day: number, title: string, content: string, mood: RecoveryReasonCurrentFeeling | null, entryDate: unknown, createdAt: unknown, updatedAt: unknown }> };

export type MyPurchasesQueryVariables = Exact<{ [key: string]: never; }>;


export type MyPurchasesQuery = { myPurchases: Array<{ id: string, planId: string, planName: string, durationDays: number, amount: number, currency: string, status: PurchaseStatus, razorpayOrderId: string | null, razorpayPaymentId: string | null, paidAt: unknown, createdAt: unknown }> };

export type MyRecoveryQueryVariables = Exact<{ [key: string]: never; }>;


export type MyRecoveryQuery = { myRecovery: { id: string, userId: string, overallScore: number, previousScore: number | null, scoreChange: number | null, trend: RecoveryTrend | null, emotionalDistress: number, acceptance: number, selfAwareness: number, selfWorth: number, emotionalStability: number, readinessToMoveForward: number, assessmentCount: number, createdAt: unknown, updatedAt: unknown } | null };

export type MyReferralQueryVariables = Exact<{ [key: string]: never; }>;


export type MyReferralQuery = { myReferral: { code: string, inviteLink: string, rewardDays: number, total: number, rewarded: number, pending: number } };

export type MyReferralsQueryVariables = Exact<{ [key: string]: never; }>;


export type MyReferralsQuery = { myReferrals: Array<{ id: string, referredUserId: string, status: string, rewardDays: number, createdAt: unknown, rewardedAt: unknown }> };

export type NextAchievementQueryVariables = Exact<{ [key: string]: never; }>;


export type NextAchievementQuery = { nextAchievement: { key: string, type: AchievementType, title: string, description: string, threshold: number, icon: string, progress: number, remaining: number } | null };

export type RecentJournalEntriesQueryVariables = Exact<{ [key: string]: never; }>;


export type RecentJournalEntriesQuery = { recentJournalEntries: Array<{ id: string, day: number, title: string, content: string, mood: RecoveryReasonCurrentFeeling | null, entryDate: unknown, createdAt: unknown, updatedAt: unknown }> };

export type RecoveryAssessmentHistoryQueryVariables = Exact<{ [key: string]: never; }>;


export type RecoveryAssessmentHistoryQuery = { recoveryAssessmentHistory: Array<{ id: string, userId: string, journeyId: string, dailySessionId: string, overallScore: number, emotionalDistress: number, acceptance: number, selfAwareness: number, selfWorth: number, emotionalStability: number, readinessToMoveForward: number, createdAt: unknown, updatedAt: unknown }> };

export type TodayMissionQueryVariables = Exact<{ [key: string]: never; }>;


export type TodayMissionQuery = { todayMission: { id: string, journeyId: string, day: number, title: string, description: string, overview: string, reminder: string, category: MissionCategory, difficulty: MissionDifficulty, status: MissionStatus | null, impact: MissionImpact, time: MissionTime, startedAt: unknown, completedAt: unknown, createdAt: unknown, updatedAt: unknown, steps: Array<{ order: number, title: string, description: string }> } };

export type TodayQuestionQueryVariables = Exact<{ [key: string]: never; }>;


export type TodayQuestionQuery = { todayQuestion: { id: string, journeyId: string, missionId: string, day: number, status: QuestionStatus, askedAt: unknown, answeredAt: unknown, createdAt: unknown, updatedAt: unknown, conversation: Array<{ role: ConversationRole, content: string | null, question: string | null, reflection: string | null, insight: string | null, summary: string | null, quickReplies: Array<string> | null, createdAt: unknown }> } };

export type RegisterDeviceMutationVariables = Exact<{
  input: DeviceInfoInput;
}>;


export type RegisterDeviceMutation = { registerDevice: boolean };

export type GetRecoveryFeelingQueryVariables = Exact<{ [key: string]: never; }>;


export type GetRecoveryFeelingQuery = { getRecoveryFeeling: RecoveryReasonCurrentFeeling };

export type GetRecoveryGoalQueryVariables = Exact<{ [key: string]: never; }>;


export type GetRecoveryGoalQuery = { getRecoveryGoal: RecoveryReasonEndGoal };

export type GetRecoveryProgramQueryVariables = Exact<{ [key: string]: never; }>;


export type GetRecoveryProgramQuery = { getRecoveryProgram: RecoveryProgram };

export type GetRecoveryTimelineQueryVariables = Exact<{ [key: string]: never; }>;


export type GetRecoveryTimelineQuery = { getRecoveryTimeline: RecoveryReasonTimeline };

export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}

export const ActivateUserDocument = new TypedDocumentString(`
    mutation ActivateUser {
  activateUser
}
    `);
export const AdvanceJourneyDayDocument = new TypedDocumentString(`
    mutation AdvanceJourneyDay {
  advanceJourneyDay {
    id
    currentDay
    phase
    status
    currentRecoveryScore
    startedAt
  }
}
    `);
export const CompleteDailySessionDocument = new TypedDocumentString(`
    mutation CompleteDailySession {
  completeDailySession {
    id
    userId
    journeyId
    missionId
    questionHistoryId
    reflectionId
    day
    status
    currentStep
    startMoods
    endMoods
    startedAt
    missionCompletedAt
    completedAt
    createdAt
    updatedAt
  }
}
    `);
export const CompleteJourneyDocument = new TypedDocumentString(`
    mutation CompleteJourney {
  completeJourney {
    id
    status
    currentDay
    currentRecoveryScore
    completedAt
    updatedAt
  }
}
    `);
export const CompleteMissionDocument = new TypedDocumentString(`
    mutation CompleteMission {
  completeMission {
    id
    day
    status
    currentStep
    missionCompletedAt
  }
}
    `);
export const CreateJournalEntryDocument = new TypedDocumentString(`
    mutation CreateJournalEntry($input: CreateJournalEntryInput!) {
  createJournalEntry(input: $input) {
    id
    day
    title
    content
    mood
    entryDate
    createdAt
    updatedAt
  }
}
    `);
export const CreatePurchaseDocument = new TypedDocumentString(`
    mutation CreatePurchase($input: CreatePurchaseInput!) {
  createPurchase(input: $input) {
    purchase {
      id
      planId
      planName
      durationDays
      amount
      currency
      status
      razorpayOrderId
      createdAt
    }
    razorpayOrderId
    amount
    currency
    keyId
  }
}
    `);
export const DeactivateUserDocument = new TypedDocumentString(`
    mutation DeactivateUser {
  deactivateUser
}
    `);
export const DeleteJournalEntryDocument = new TypedDocumentString(`
    mutation DeleteJournalEntry($id: String!) {
  deleteJournalEntry(id: $id)
}
    `);
export const FollowUpDocument = new TypedDocumentString(`
    mutation FollowUp($input: FollowUpInput!) {
  followUp(input: $input) {
    id
    status
    conversation {
      role
      content
      reflection
      insight
      question
      summary
      createdAt
    }
  }
}
    `);
export const GenerateReflectionDocument = new TypedDocumentString(`
    mutation GenerateReflection {
  generateReflection {
    realization
    feeling
    need
    action
  }
}
    `);
export const LogoutDocument = new TypedDocumentString(`
    mutation Logout {
  logout
}
    `);
export const LogoutAllDocument = new TypedDocumentString(`
    mutation LogoutAll {
  logoutAll
}
    `);
export const PauseJourneyDocument = new TypedDocumentString(`
    mutation PauseJourney {
  pauseJourney {
    id
    status
    currentDay
    currentRecoveryScore
    pausedAt
    updatedAt
  }
}
    `);
export const PrepareAiChatMessageDocument = new TypedDocumentString(`
    mutation PrepareAiChatMessage($input: SendAiChatMessageInput!) {
  prepareAiChatMessage(input: $input) {
    streamId
    userMessage {
      id
      role
      content
      quickReplies
      status
      createdAt
    }
    aiMessage {
      id
      role
      content
      quickReplies
      status
      createdAt
    }
  }
}
    `);
export const RefreshTokenDocument = new TypedDocumentString(`
    mutation RefreshToken($input: RefreshTokenInput!) {
  refreshToken(input: $input) {
    accessToken
    refreshToken
  }
}
    `);
export const RequestChangePasswordOtpDocument = new TypedDocumentString(`
    mutation RequestChangePasswordOtp {
  requestChangePasswordOtp
}
    `);
export const ResumeJourneyDocument = new TypedDocumentString(`
    mutation ResumeJourney {
  resumeJourney {
    id
    status
    currentDay
    currentRecoveryScore
    pausedAt
    updatedAt
  }
}
    `);
export const SendAiChatMessageDocument = new TypedDocumentString(`
    mutation SendAiChatMessage($input: SendAiChatMessageInput!) {
  sendAiChatMessage(input: $input) {
    userMessage {
      id
      role
      content
      quickReplies
      createdAt
    }
    aiMessage {
      id
      role
      content
      quickReplies
      createdAt
    }
  }
}
    `);
export const SetDailySessionEndMoodsDocument = new TypedDocumentString(`
    mutation setDailySessionEndMoods($input: SetDailySessionMoodsInput!) {
  setDailySessionEndMoods(input: $input) {
    id
    userId
    journeyId
    missionId
    questionHistoryId
    reflectionId
    day
    status
    currentStep
    startMoods
    endMoods
    startedAt
    missionCompletedAt
    completedAt
    createdAt
    updatedAt
  }
}
    `);
export const SetDailySessionStartMoodsDocument = new TypedDocumentString(`
    mutation setDailySessionStartMoods($input: SetDailySessionMoodsInput!) {
  setDailySessionStartMoods(input: $input) {
    id
    userId
    journeyId
    missionId
    questionHistoryId
    reflectionId
    day
    status
    currentStep
    startMoods
    endMoods
    startedAt
    missionCompletedAt
    completedAt
    createdAt
    updatedAt
  }
}
    `);
export const StartAiChatMessageDocument = new TypedDocumentString(`
    mutation StartAiChatMessage($messageId: ID!, $streamId: String!) {
  startAiChatMessage(messageId: $messageId, streamId: $streamId)
}
    `);
export const StartDailySessionDocument = new TypedDocumentString(`
    mutation startDailySession {
  startDailySession {
    id
    userId
    journeyId
    missionId
    questionHistoryId
    reflectionId
    day
    status
    currentStep
    startMoods
    endMoods
    startedAt
    missionCompletedAt
    completedAt
    createdAt
    updatedAt
  }
}
    `);
export const StartJourneyDocument = new TypedDocumentString(`
    mutation StartJourney($input: StartJourneyInput!) {
  startJourney(input: $input) {
    id
    userId
    program
    status
    currentDay
    currentRecoveryScore
    startedAt
    pausedAt
    completedAt
    createdAt
    updatedAt
  }
}
    `);
export const StartMissionDocument = new TypedDocumentString(`
    mutation StartMission {
  startMission {
    id
    day
    status
    currentStep
    missionCompletedAt
  }
}
    `);
export const UpdateApplicationMetadataDocument = new TypedDocumentString(`
    mutation UpdateApplicationMetadata($input: UpdateApplicationMetadataInput!) {
  updateApplicationMetadata(input: $input) {
    id
    theme
    language
    createdAt
    updatedAt
  }
}
    `);
export const UpdateDailySessionStepDocument = new TypedDocumentString(`
    mutation updateDailySessionStep($input: UpdateDailySessionStepInput!) {
  updateDailySessionStep(input: $input) {
    id
    userId
    journeyId
    missionId
    questionHistoryId
    reflectionId
    day
    status
    currentStep
    startMoods
    endMoods
    startedAt
    missionCompletedAt
    completedAt
    createdAt
    updatedAt
  }
}
    `);
export const UpdateJournalEntryDocument = new TypedDocumentString(`
    mutation UpdateJournalEntry($id: String!, $input: UpdateJournalEntryInput!) {
  updateJournalEntry(id: $id, input: $input) {
    id
    day
    title
    content
    mood
    entryDate
    createdAt
    updatedAt
  }
}
    `);
export const UpdateProfileDocument = new TypedDocumentString(`
    mutation UpdateProfile($input: UpdateProfileInput!) {
  updateProfile(input: $input) {
    user {
      id
      email
      displayName
      gender
      role
      emailVerified
      isActive
      avatarUrl
      bio
      phone
      dob
      locationName
      locationLat
      locationLong
      timezone
      locale
      createdAt
      updatedAt
      whatBringsYouHere
      howLongHasItBeen
      howAreYouFeeling
      whatWouldYouLikeHelpWith
    }
    updatedFields
  }
}
    `);
export const UpdateReflectionDocument = new TypedDocumentString(`
    mutation UpdateReflection($input: CreateReflectionInput!) {
  updateReflection(input: $input) {
    id
    userId
    journeyId
    missionId
    questionHistoryId
    realization
    feeling
    need
    action
    userMessage
    completedAt
    createdAt
    updatedAt
  }
}
    `);
export const UploadSingleFilesDocument = new TypedDocumentString(`
    mutation UploadSingleFiles($file: Upload!) {
  uploadSingleFiles(file: $file) {
    url
    format
    folder
    width
    height
    bytes
    asset_id
    public_id
  }
}
    `);
export const VerifyChangePasswordOtpDocument = new TypedDocumentString(`
    mutation VerifyChangePasswordOtp($input: VerifyChangePasswordOtpInput!) {
  verifyChangePasswordOtp(input: $input)
}
    `);
export const VerifyPurchasePaymentDocument = new TypedDocumentString(`
    mutation VerifyPurchasePayment($input: VerifyPurchasePaymentInput!) {
  verifyPurchasePayment(input: $input) {
    id
    planId
    planName
    durationDays
    amount
    currency
    status
    razorpayPaymentId
    paidAt
    createdAt
  }
}
    `);
export const GoogleLoginDocument = new TypedDocumentString(`
    mutation GoogleLogin($input: GoogleLoginInput!) {
  googleLogin(input: $input) {
    accessToken
    refreshToken
  }
}
    `);
export const GoogleRegisterDocument = new TypedDocumentString(`
    mutation GoogleRegister($input: GoogleRegisterInput!) {
  googleRegister(input: $input) {
    accessToken
    refreshToken
  }
}
    `);
export const LoginDocument = new TypedDocumentString(`
    mutation Login($input: LoginInput!) {
  login(input: $input) {
    accessToken
    refreshToken
  }
}
    `);
export const RegisterDocument = new TypedDocumentString(`
    mutation Register($input: RegisterInput!) {
  register(input: $input)
}
    `);
export const RequestForgotPasswordOtpDocument = new TypedDocumentString(`
    mutation RequestForgotPasswordOtp($input: RequestForgotPasswordInput!) {
  requestForgotPasswordOtp(input: $input)
}
    `);
export const ResendEmailVerificationOtpDocument = new TypedDocumentString(`
    mutation ResendEmailVerificationOtp($input: ResendEmailOtpInput!) {
  resendEmailVerificationOtp(input: $input)
}
    `);
export const ResetForgottenPasswordDocument = new TypedDocumentString(`
    mutation ResetForgottenPassword($input: ResetForgottenPasswordInput!) {
  resetForgottenPassword(input: $input)
}
    `);
export const VerifyEmailOtpDocument = new TypedDocumentString(`
    mutation VerifyEmailOtp($input: VerifyEmailOtpInput!) {
  verifyEmailOtp(input: $input) {
    accessToken
    refreshToken
  }
}
    `);
export const VerifyForgotPasswordOtpDocument = new TypedDocumentString(`
    mutation VerifyForgotPasswordOtp($input: VerifyForgotPasswordOtpInput!) {
  verifyForgotPasswordOtp(input: $input) {
    resetToken
  }
}
    `);
export const ActiveDailySessionDocument = new TypedDocumentString(`
    query ActiveDailySession {
  activeDailySession {
    id
    userId
    journeyId
    missionId
    questionHistoryId
    reflectionId
    day
    status
    currentStep
    startMoods
    endMoods
    startedAt
    missionCompletedAt
    completedAt
    createdAt
    updatedAt
  }
}
    `);
export const ActiveJourneyDocument = new TypedDocumentString(`
    query ActiveJourney {
  activeJourney {
    id
    userId
    program
    status
    currentDay
    currentRecoveryScore
    startedAt
    pausedAt
    completedAt
    createdAt
    updatedAt
  }
}
    `);
export const ApplicationConfigDocument = new TypedDocumentString(`
    query ApplicationConfig {
  applicationConfig {
    id
    totalProgramDays
    aiCoachName
    aiCoachMessage
    profileSummaryStatusText
    profileSummaryQuote
    createdAt
    updatedAt
  }
}
    `);
export const ApplicationMetadataDocument = new TypedDocumentString(`
    query ApplicationMetadata {
  applicationMetadata {
    id
    theme
    language
    createdAt
    updatedAt
  }
}
    `);
export const AvailablePlansDocument = new TypedDocumentString(`
    query AvailablePlans {
  availablePlans {
    id
    code
    name
    durationDays
    baseAmount
    discountPercentage
    discountAmount
    payableAmount
    currency
    status
    sortOrder
    pricePerDay
    discountPerDay
  }
}
    `);
export const CompletedMissionHistoryDocument = new TypedDocumentString(`
    query CompletedMissionHistory {
  completedMissionHistory {
    id
    day
    completedAt
    mission {
      id
      day
      title
      description
      overview
      reminder
      category
      difficulty
      impact
      time
      steps {
        order
        title
        description
      }
    }
  }
}
    `);
export const CurrentSessionReflectionDocument = new TypedDocumentString(`
    query CurrentSessionReflection {
  currentSessionReflection {
    id
    userId
    journeyId
    missionId
    questionHistoryId
    realization
    feeling
    need
    action
    userMessage
    completedAt
    createdAt
    updatedAt
  }
}
    `);
export const DailySessionHistoryDocument = new TypedDocumentString(`
    query DailySessionHistory {
  dailySessionHistory {
    id
    status
    reflectionId
    missionCompletedAt
    completedAt
  }
}
    `);
export const DailySessionHistoryByDayDocument = new TypedDocumentString(`
    query DailySessionHistoryByDay($day: Int!) {
  dailySessionHistoryByDay(day: $day) {
    id
    day
    createdAt
    dailySession {
      id
      userId
      journeyId
      missionId
      questionHistoryId
      day
      status
      currentStep
      startMoods
      endMoods
      reflectionId
      startedAt
      missionCompletedAt
      completedAt
      createdAt
      updatedAt
    }
    question {
      id
      journeyId
      missionId
      day
      status
      conversation {
        role
        content
        reflection
        insight
        question
        summary
        createdAt
      }
      askedAt
      answeredAt
      createdAt
      updatedAt
    }
    mission {
      id
      journeyId
      day
      title
      description
      overview
      reminder
      category
      difficulty
      impact
      time
      steps {
        title
        description
      }
      createdAt
      updatedAt
      startedAt
      completedAt
    }
    reflection {
      id
      userId
      journeyId
      missionId
      questionHistoryId
      realization
      feeling
      need
      action
      completedAt
      createdAt
      updatedAt
    }
  }
}
    `);
export const GetRecoveryScoreTrendForLastNDayDocument = new TypedDocumentString(`
    query GetRecoveryScoreTrendForLastNDay($days: Int!) {
  getRecoveryScoreTrendForLastNDay(days: $days) {
    assessmentId
    day
    score
    previousScore
    scoreChange
    trend
    createdAt
  }
}
    `);
export const JournalEntryDocument = new TypedDocumentString(`
    query JournalEntry($id: String!) {
  journalEntry(id: $id) {
    id
    day
    title
    content
    mood
    entryDate
    createdAt
    updatedAt
  }
}
    `);
export const LatestAiChatMessageDocument = new TypedDocumentString(`
    query LatestAiChatMessage {
  latestAiChatMessage {
    id
    role
    content
    quickReplies
    createdAt
  }
}
    `);
export const MeDocument = new TypedDocumentString(`
    query Me {
  me {
    id
    email
    displayName
    gender
    avatarUrl
    bio
    phone
    dob
    locationName
    locationLat
    locationLong
    timezone
    locale
    emailVerified
    isActive
    createdAt
    updatedAt
    whatBringsYouHere
    howLongHasItBeen
    howAreYouFeeling
    whatWouldYouLikeHelpWith
    habits
  }
}
    `);
export const MissionHistoryDocument = new TypedDocumentString(`
    query MissionHistory($journeyId: ID!) {
  missionHistory(journeyId: $journeyId) {
    id
    journeyId
    day
    title
    description
    overview
    reminder
    category
    difficulty
    impact
    time
    steps {
      order
      title
      description
    }
    createdAt
    updatedAt
  }
}
    `);
export const MoodThisWeekDocument = new TypedDocumentString(`
    query MoodThisWeek {
  moodThisWeek {
    dailySessionId
    day
    date
    startMoods
    endMoods
    startMoodAverage
    endMoodAverage
  }
}
    `);
export const MotivationalMessageDocument = new TypedDocumentString(`
    query MotivationalMessage {
  motivationalMessage {
    id
    title
    description
  }
}
    `);
export const MyAccessDocument = new TypedDocumentString(`
    query MyAccess {
  myAccess {
    id
    level
    canAccessDailySessions
    assistantMessagesPerDay
    assistantMessagesUsed
    assistantMessagesRemaining
    trialJourneyId
    trialStatus
    trialStartedAt
    trialExpiredAt
    premiumTotalDays
    premiumConsumedDays
    premiumRemainingDays
    premiumPlanName
    premiumPlanId
    createdAt
    updatedAt
  }
}
    `);
export const MyAchievementsDocument = new TypedDocumentString(`
    query MyAchievements {
  myAchievements {
    id
    key
    type
    title
    description
    threshold
    icon
    unlocked
    unlockedAt
  }
}
    `);
export const MyAiChatConversationsDocument = new TypedDocumentString(`
    query MyAiChatConversations {
  myAiChatConversations {
    id
    title
    messages {
      id
      role
      content
      quickReplies
      createdAt
    }
    createdAt
    updatedAt
  }
}
    `);
export const MyJournalEntriesDocument = new TypedDocumentString(`
    query MyJournalEntries {
  myJournalEntries {
    id
    day
    title
    content
    mood
    entryDate
    createdAt
    updatedAt
  }
}
    `);
export const MyPurchasesDocument = new TypedDocumentString(`
    query MyPurchases {
  myPurchases {
    id
    planId
    planName
    durationDays
    amount
    currency
    status
    razorpayOrderId
    razorpayPaymentId
    paidAt
    createdAt
  }
}
    `);
export const MyRecoveryDocument = new TypedDocumentString(`
    query MyRecovery {
  myRecovery {
    id
    userId
    overallScore
    previousScore
    scoreChange
    trend
    emotionalDistress
    acceptance
    selfAwareness
    selfWorth
    emotionalStability
    readinessToMoveForward
    assessmentCount
    createdAt
    updatedAt
  }
}
    `);
export const MyReferralDocument = new TypedDocumentString(`
    query MyReferral {
  myReferral {
    code
    inviteLink
    rewardDays
    total
    rewarded
    pending
  }
}
    `);
export const MyReferralsDocument = new TypedDocumentString(`
    query MyReferrals {
  myReferrals {
    id
    referredUserId
    status
    rewardDays
    createdAt
    rewardedAt
  }
}
    `);
export const NextAchievementDocument = new TypedDocumentString(`
    query NextAchievement {
  nextAchievement {
    key
    type
    title
    description
    threshold
    icon
    progress
    remaining
  }
}
    `);
export const RecentJournalEntriesDocument = new TypedDocumentString(`
    query RecentJournalEntries {
  recentJournalEntries {
    id
    day
    title
    content
    mood
    entryDate
    createdAt
    updatedAt
  }
}
    `);
export const RecoveryAssessmentHistoryDocument = new TypedDocumentString(`
    query RecoveryAssessmentHistory {
  recoveryAssessmentHistory {
    id
    userId
    journeyId
    dailySessionId
    overallScore
    emotionalDistress
    acceptance
    selfAwareness
    selfWorth
    emotionalStability
    readinessToMoveForward
    createdAt
    updatedAt
  }
}
    `);
export const TodayMissionDocument = new TypedDocumentString(`
    query TodayMission {
  todayMission {
    id
    journeyId
    day
    title
    description
    overview
    reminder
    category
    difficulty
    status
    impact
    time
    steps {
      order
      title
      description
    }
    startedAt
    completedAt
    createdAt
    updatedAt
  }
}
    `);
export const TodayQuestionDocument = new TypedDocumentString(`
    query TodayQuestion {
  todayQuestion {
    id
    journeyId
    missionId
    day
    status
    askedAt
    answeredAt
    createdAt
    updatedAt
    conversation {
      role
      content
      question
      reflection
      insight
      summary
      quickReplies
      createdAt
    }
  }
}
    `);
export const RegisterDeviceDocument = new TypedDocumentString(`
    mutation RegisterDevice($input: DeviceInfoInput!) {
  registerDevice(input: $input)
}
    `);
export const GetRecoveryFeelingDocument = new TypedDocumentString(`
    query GetRecoveryFeeling {
  getRecoveryFeeling
}
    `);
export const GetRecoveryGoalDocument = new TypedDocumentString(`
    query GetRecoveryGoal {
  getRecoveryGoal
}
    `);
export const GetRecoveryProgramDocument = new TypedDocumentString(`
    query GetRecoveryProgram {
  getRecoveryProgram
}
    `);
export const GetRecoveryTimelineDocument = new TypedDocumentString(`
    query GetRecoveryTimeline {
  getRecoveryTimeline
}
    `);

const injectedRtkApi = api.injectEndpoints({
  endpoints: (build) => ({
    ActivateUser: build.mutation<ActivateUserMutation, ActivateUserMutationVariables | void>({
      query: (variables) => ({ document: ActivateUserDocument as unknown as string, variables })
    }),
    AdvanceJourneyDay: build.mutation<AdvanceJourneyDayMutation, AdvanceJourneyDayMutationVariables | void>({
      query: (variables) => ({ document: AdvanceJourneyDayDocument as unknown as string, variables })
    }),
    CompleteDailySession: build.mutation<CompleteDailySessionMutation, CompleteDailySessionMutationVariables | void>({
      query: (variables) => ({ document: CompleteDailySessionDocument as unknown as string, variables })
    }),
    CompleteJourney: build.mutation<CompleteJourneyMutation, CompleteJourneyMutationVariables | void>({
      query: (variables) => ({ document: CompleteJourneyDocument as unknown as string, variables })
    }),
    CompleteMission: build.mutation<CompleteMissionMutation, CompleteMissionMutationVariables | void>({
      query: (variables) => ({ document: CompleteMissionDocument as unknown as string, variables })
    }),
    CreateJournalEntry: build.mutation<CreateJournalEntryMutation, CreateJournalEntryMutationVariables>({
      query: (variables) => ({ document: CreateJournalEntryDocument as unknown as string, variables })
    }),
    CreatePurchase: build.mutation<CreatePurchaseMutation, CreatePurchaseMutationVariables>({
      query: (variables) => ({ document: CreatePurchaseDocument as unknown as string, variables })
    }),
    DeactivateUser: build.mutation<DeactivateUserMutation, DeactivateUserMutationVariables | void>({
      query: (variables) => ({ document: DeactivateUserDocument as unknown as string, variables })
    }),
    DeleteJournalEntry: build.mutation<DeleteJournalEntryMutation, DeleteJournalEntryMutationVariables>({
      query: (variables) => ({ document: DeleteJournalEntryDocument as unknown as string, variables })
    }),
    FollowUp: build.mutation<FollowUpMutation, FollowUpMutationVariables>({
      query: (variables) => ({ document: FollowUpDocument as unknown as string, variables })
    }),
    GenerateReflection: build.mutation<GenerateReflectionMutation, GenerateReflectionMutationVariables | void>({
      query: (variables) => ({ document: GenerateReflectionDocument as unknown as string, variables })
    }),
    Logout: build.mutation<LogoutMutation, LogoutMutationVariables | void>({
      query: (variables) => ({ document: LogoutDocument as unknown as string, variables })
    }),
    LogoutAll: build.mutation<LogoutAllMutation, LogoutAllMutationVariables | void>({
      query: (variables) => ({ document: LogoutAllDocument as unknown as string, variables })
    }),
    PauseJourney: build.mutation<PauseJourneyMutation, PauseJourneyMutationVariables | void>({
      query: (variables) => ({ document: PauseJourneyDocument as unknown as string, variables })
    }),
    PrepareAiChatMessage: build.mutation<PrepareAiChatMessageMutation, PrepareAiChatMessageMutationVariables>({
      query: (variables) => ({ document: PrepareAiChatMessageDocument as unknown as string, variables })
    }),
    RefreshToken: build.mutation<RefreshTokenMutation, RefreshTokenMutationVariables>({
      query: (variables) => ({ document: RefreshTokenDocument as unknown as string, variables })
    }),
    RequestChangePasswordOtp: build.mutation<RequestChangePasswordOtpMutation, RequestChangePasswordOtpMutationVariables | void>({
      query: (variables) => ({ document: RequestChangePasswordOtpDocument as unknown as string, variables })
    }),
    ResumeJourney: build.mutation<ResumeJourneyMutation, ResumeJourneyMutationVariables | void>({
      query: (variables) => ({ document: ResumeJourneyDocument as unknown as string, variables })
    }),
    SendAiChatMessage: build.mutation<SendAiChatMessageMutation, SendAiChatMessageMutationVariables>({
      query: (variables) => ({ document: SendAiChatMessageDocument as unknown as string, variables })
    }),
    setDailySessionEndMoods: build.mutation<SetDailySessionEndMoodsMutation, SetDailySessionEndMoodsMutationVariables>({
      query: (variables) => ({ document: SetDailySessionEndMoodsDocument as unknown as string, variables })
    }),
    setDailySessionStartMoods: build.mutation<SetDailySessionStartMoodsMutation, SetDailySessionStartMoodsMutationVariables>({
      query: (variables) => ({ document: SetDailySessionStartMoodsDocument as unknown as string, variables })
    }),
    StartAiChatMessage: build.mutation<StartAiChatMessageMutation, StartAiChatMessageMutationVariables>({
      query: (variables) => ({ document: StartAiChatMessageDocument as unknown as string, variables })
    }),
    startDailySession: build.mutation<StartDailySessionMutation, StartDailySessionMutationVariables | void>({
      query: (variables) => ({ document: StartDailySessionDocument as unknown as string, variables })
    }),
    StartJourney: build.mutation<StartJourneyMutation, StartJourneyMutationVariables>({
      query: (variables) => ({ document: StartJourneyDocument as unknown as string, variables })
    }),
    StartMission: build.mutation<StartMissionMutation, StartMissionMutationVariables | void>({
      query: (variables) => ({ document: StartMissionDocument as unknown as string, variables })
    }),
    UpdateApplicationMetadata: build.mutation<UpdateApplicationMetadataMutation, UpdateApplicationMetadataMutationVariables>({
      query: (variables) => ({ document: UpdateApplicationMetadataDocument as unknown as string, variables })
    }),
    updateDailySessionStep: build.mutation<UpdateDailySessionStepMutation, UpdateDailySessionStepMutationVariables>({
      query: (variables) => ({ document: UpdateDailySessionStepDocument as unknown as string, variables })
    }),
    UpdateJournalEntry: build.mutation<UpdateJournalEntryMutation, UpdateJournalEntryMutationVariables>({
      query: (variables) => ({ document: UpdateJournalEntryDocument as unknown as string, variables })
    }),
    UpdateProfile: build.mutation<UpdateProfileMutation, UpdateProfileMutationVariables>({
      query: (variables) => ({ document: UpdateProfileDocument as unknown as string, variables })
    }),
    UpdateReflection: build.mutation<UpdateReflectionMutation, UpdateReflectionMutationVariables>({
      query: (variables) => ({ document: UpdateReflectionDocument as unknown as string, variables })
    }),
    UploadSingleFiles: build.mutation<UploadSingleFilesMutation, UploadSingleFilesMutationVariables>({
      query: (variables) => ({ document: UploadSingleFilesDocument as unknown as string, variables })
    }),
    VerifyChangePasswordOtp: build.mutation<VerifyChangePasswordOtpMutation, VerifyChangePasswordOtpMutationVariables>({
      query: (variables) => ({ document: VerifyChangePasswordOtpDocument as unknown as string, variables })
    }),
    VerifyPurchasePayment: build.mutation<VerifyPurchasePaymentMutation, VerifyPurchasePaymentMutationVariables>({
      query: (variables) => ({ document: VerifyPurchasePaymentDocument as unknown as string, variables })
    }),
    GoogleLogin: build.mutation<GoogleLoginMutation, GoogleLoginMutationVariables>({
      query: (variables) => ({ document: GoogleLoginDocument as unknown as string, variables })
    }),
    GoogleRegister: build.mutation<GoogleRegisterMutation, GoogleRegisterMutationVariables>({
      query: (variables) => ({ document: GoogleRegisterDocument as unknown as string, variables })
    }),
    Login: build.mutation<LoginMutation, LoginMutationVariables>({
      query: (variables) => ({ document: LoginDocument as unknown as string, variables })
    }),
    Register: build.mutation<RegisterMutation, RegisterMutationVariables>({
      query: (variables) => ({ document: RegisterDocument as unknown as string, variables })
    }),
    RequestForgotPasswordOtp: build.mutation<RequestForgotPasswordOtpMutation, RequestForgotPasswordOtpMutationVariables>({
      query: (variables) => ({ document: RequestForgotPasswordOtpDocument as unknown as string, variables })
    }),
    ResendEmailVerificationOtp: build.mutation<ResendEmailVerificationOtpMutation, ResendEmailVerificationOtpMutationVariables>({
      query: (variables) => ({ document: ResendEmailVerificationOtpDocument as unknown as string, variables })
    }),
    ResetForgottenPassword: build.mutation<ResetForgottenPasswordMutation, ResetForgottenPasswordMutationVariables>({
      query: (variables) => ({ document: ResetForgottenPasswordDocument as unknown as string, variables })
    }),
    VerifyEmailOtp: build.mutation<VerifyEmailOtpMutation, VerifyEmailOtpMutationVariables>({
      query: (variables) => ({ document: VerifyEmailOtpDocument as unknown as string, variables })
    }),
    VerifyForgotPasswordOtp: build.mutation<VerifyForgotPasswordOtpMutation, VerifyForgotPasswordOtpMutationVariables>({
      query: (variables) => ({ document: VerifyForgotPasswordOtpDocument as unknown as string, variables })
    }),
    ActiveDailySession: build.query<ActiveDailySessionQuery, ActiveDailySessionQueryVariables | void>({
      query: (variables) => ({ document: ActiveDailySessionDocument as unknown as string, variables })
    }),
    ActiveJourney: build.query<ActiveJourneyQuery, ActiveJourneyQueryVariables | void>({
      query: (variables) => ({ document: ActiveJourneyDocument as unknown as string, variables })
    }),
    ApplicationConfig: build.query<ApplicationConfigQuery, ApplicationConfigQueryVariables | void>({
      query: (variables) => ({ document: ApplicationConfigDocument as unknown as string, variables })
    }),
    ApplicationMetadata: build.query<ApplicationMetadataQuery, ApplicationMetadataQueryVariables | void>({
      query: (variables) => ({ document: ApplicationMetadataDocument as unknown as string, variables })
    }),
    AvailablePlans: build.query<AvailablePlansQuery, AvailablePlansQueryVariables | void>({
      query: (variables) => ({ document: AvailablePlansDocument as unknown as string, variables })
    }),
    CompletedMissionHistory: build.query<CompletedMissionHistoryQuery, CompletedMissionHistoryQueryVariables | void>({
      query: (variables) => ({ document: CompletedMissionHistoryDocument as unknown as string, variables })
    }),
    CurrentSessionReflection: build.query<CurrentSessionReflectionQuery, CurrentSessionReflectionQueryVariables | void>({
      query: (variables) => ({ document: CurrentSessionReflectionDocument as unknown as string, variables })
    }),
    DailySessionHistory: build.query<DailySessionHistoryQuery, DailySessionHistoryQueryVariables | void>({
      query: (variables) => ({ document: DailySessionHistoryDocument as unknown as string, variables })
    }),
    DailySessionHistoryByDay: build.query<DailySessionHistoryByDayQuery, DailySessionHistoryByDayQueryVariables>({
      query: (variables) => ({ document: DailySessionHistoryByDayDocument as unknown as string, variables })
    }),
    GetRecoveryScoreTrendForLastNDay: build.query<GetRecoveryScoreTrendForLastNDayQuery, GetRecoveryScoreTrendForLastNDayQueryVariables>({
      query: (variables) => ({ document: GetRecoveryScoreTrendForLastNDayDocument as unknown as string, variables })
    }),
    JournalEntry: build.query<JournalEntryQuery, JournalEntryQueryVariables>({
      query: (variables) => ({ document: JournalEntryDocument as unknown as string, variables })
    }),
    LatestAiChatMessage: build.query<LatestAiChatMessageQuery, LatestAiChatMessageQueryVariables | void>({
      query: (variables) => ({ document: LatestAiChatMessageDocument as unknown as string, variables })
    }),
    Me: build.query<MeQuery, MeQueryVariables | void>({
      query: (variables) => ({ document: MeDocument as unknown as string, variables })
    }),
    MissionHistory: build.query<MissionHistoryQuery, MissionHistoryQueryVariables>({
      query: (variables) => ({ document: MissionHistoryDocument as unknown as string, variables })
    }),
    MoodThisWeek: build.query<MoodThisWeekQuery, MoodThisWeekQueryVariables | void>({
      query: (variables) => ({ document: MoodThisWeekDocument as unknown as string, variables })
    }),
    MotivationalMessage: build.query<MotivationalMessageQuery, MotivationalMessageQueryVariables | void>({
      query: (variables) => ({ document: MotivationalMessageDocument as unknown as string, variables })
    }),
    MyAccess: build.query<MyAccessQuery, MyAccessQueryVariables | void>({
      query: (variables) => ({ document: MyAccessDocument as unknown as string, variables })
    }),
    MyAchievements: build.query<MyAchievementsQuery, MyAchievementsQueryVariables | void>({
      query: (variables) => ({ document: MyAchievementsDocument as unknown as string, variables })
    }),
    MyAiChatConversations: build.query<MyAiChatConversationsQuery, MyAiChatConversationsQueryVariables | void>({
      query: (variables) => ({ document: MyAiChatConversationsDocument as unknown as string, variables })
    }),
    MyJournalEntries: build.query<MyJournalEntriesQuery, MyJournalEntriesQueryVariables | void>({
      query: (variables) => ({ document: MyJournalEntriesDocument as unknown as string, variables })
    }),
    MyPurchases: build.query<MyPurchasesQuery, MyPurchasesQueryVariables | void>({
      query: (variables) => ({ document: MyPurchasesDocument as unknown as string, variables })
    }),
    MyRecovery: build.query<MyRecoveryQuery, MyRecoveryQueryVariables | void>({
      query: (variables) => ({ document: MyRecoveryDocument as unknown as string, variables })
    }),
    MyReferral: build.query<MyReferralQuery, MyReferralQueryVariables | void>({
      query: (variables) => ({ document: MyReferralDocument as unknown as string, variables })
    }),
    MyReferrals: build.query<MyReferralsQuery, MyReferralsQueryVariables | void>({
      query: (variables) => ({ document: MyReferralsDocument as unknown as string, variables })
    }),
    NextAchievement: build.query<NextAchievementQuery, NextAchievementQueryVariables | void>({
      query: (variables) => ({ document: NextAchievementDocument as unknown as string, variables })
    }),
    RecentJournalEntries: build.query<RecentJournalEntriesQuery, RecentJournalEntriesQueryVariables | void>({
      query: (variables) => ({ document: RecentJournalEntriesDocument as unknown as string, variables })
    }),
    RecoveryAssessmentHistory: build.query<RecoveryAssessmentHistoryQuery, RecoveryAssessmentHistoryQueryVariables | void>({
      query: (variables) => ({ document: RecoveryAssessmentHistoryDocument as unknown as string, variables })
    }),
    TodayMission: build.query<TodayMissionQuery, TodayMissionQueryVariables | void>({
      query: (variables) => ({ document: TodayMissionDocument as unknown as string, variables })
    }),
    TodayQuestion: build.query<TodayQuestionQuery, TodayQuestionQueryVariables | void>({
      query: (variables) => ({ document: TodayQuestionDocument as unknown as string, variables })
    }),
    RegisterDevice: build.mutation<RegisterDeviceMutation, RegisterDeviceMutationVariables>({
      query: (variables) => ({ document: RegisterDeviceDocument as unknown as string, variables })
    }),
    GetRecoveryFeeling: build.query<GetRecoveryFeelingQuery, GetRecoveryFeelingQueryVariables | void>({
      query: (variables) => ({ document: GetRecoveryFeelingDocument as unknown as string, variables })
    }),
    GetRecoveryGoal: build.query<GetRecoveryGoalQuery, GetRecoveryGoalQueryVariables | void>({
      query: (variables) => ({ document: GetRecoveryGoalDocument as unknown as string, variables })
    }),
    GetRecoveryProgram: build.query<GetRecoveryProgramQuery, GetRecoveryProgramQueryVariables | void>({
      query: (variables) => ({ document: GetRecoveryProgramDocument as unknown as string, variables })
    }),
    GetRecoveryTimeline: build.query<GetRecoveryTimelineQuery, GetRecoveryTimelineQueryVariables | void>({
      query: (variables) => ({ document: GetRecoveryTimelineDocument as unknown as string, variables })
    }),
  }),
});

export { injectedRtkApi as api };
export const { useActivateUserMutation, useAdvanceJourneyDayMutation, useCompleteDailySessionMutation, useCompleteJourneyMutation, useCompleteMissionMutation, useCreateJournalEntryMutation, useCreatePurchaseMutation, useDeactivateUserMutation, useDeleteJournalEntryMutation, useFollowUpMutation, useGenerateReflectionMutation, useLogoutMutation, useLogoutAllMutation, usePauseJourneyMutation, usePrepareAiChatMessageMutation, useRefreshTokenMutation, useRequestChangePasswordOtpMutation, useResumeJourneyMutation, useSendAiChatMessageMutation, useSetDailySessionEndMoodsMutation, useSetDailySessionStartMoodsMutation, useStartAiChatMessageMutation, useStartDailySessionMutation, useStartJourneyMutation, useStartMissionMutation, useUpdateApplicationMetadataMutation, useUpdateDailySessionStepMutation, useUpdateJournalEntryMutation, useUpdateProfileMutation, useUpdateReflectionMutation, useUploadSingleFilesMutation, useVerifyChangePasswordOtpMutation, useVerifyPurchasePaymentMutation, useGoogleLoginMutation, useGoogleRegisterMutation, useLoginMutation, useRegisterMutation, useRequestForgotPasswordOtpMutation, useResendEmailVerificationOtpMutation, useResetForgottenPasswordMutation, useVerifyEmailOtpMutation, useVerifyForgotPasswordOtpMutation, useActiveDailySessionQuery, useLazyActiveDailySessionQuery, useActiveJourneyQuery, useLazyActiveJourneyQuery, useApplicationConfigQuery, useLazyApplicationConfigQuery, useApplicationMetadataQuery, useLazyApplicationMetadataQuery, useAvailablePlansQuery, useLazyAvailablePlansQuery, useCompletedMissionHistoryQuery, useLazyCompletedMissionHistoryQuery, useCurrentSessionReflectionQuery, useLazyCurrentSessionReflectionQuery, useDailySessionHistoryQuery, useLazyDailySessionHistoryQuery, useDailySessionHistoryByDayQuery, useLazyDailySessionHistoryByDayQuery, useGetRecoveryScoreTrendForLastNDayQuery, useLazyGetRecoveryScoreTrendForLastNDayQuery, useJournalEntryQuery, useLazyJournalEntryQuery, useLatestAiChatMessageQuery, useLazyLatestAiChatMessageQuery, useMeQuery, useLazyMeQuery, useMissionHistoryQuery, useLazyMissionHistoryQuery, useMoodThisWeekQuery, useLazyMoodThisWeekQuery, useMotivationalMessageQuery, useLazyMotivationalMessageQuery, useMyAccessQuery, useLazyMyAccessQuery, useMyAchievementsQuery, useLazyMyAchievementsQuery, useMyAiChatConversationsQuery, useLazyMyAiChatConversationsQuery, useMyJournalEntriesQuery, useLazyMyJournalEntriesQuery, useMyPurchasesQuery, useLazyMyPurchasesQuery, useMyRecoveryQuery, useLazyMyRecoveryQuery, useMyReferralQuery, useLazyMyReferralQuery, useMyReferralsQuery, useLazyMyReferralsQuery, useNextAchievementQuery, useLazyNextAchievementQuery, useRecentJournalEntriesQuery, useLazyRecentJournalEntriesQuery, useRecoveryAssessmentHistoryQuery, useLazyRecoveryAssessmentHistoryQuery, useTodayMissionQuery, useLazyTodayMissionQuery, useTodayQuestionQuery, useLazyTodayQuestionQuery, useRegisterDeviceMutation, useGetRecoveryFeelingQuery, useLazyGetRecoveryFeelingQuery, useGetRecoveryGoalQuery, useLazyGetRecoveryGoalQuery, useGetRecoveryProgramQuery, useLazyGetRecoveryProgramQuery, useGetRecoveryTimelineQuery, useLazyGetRecoveryTimelineQuery } = injectedRtkApi;

