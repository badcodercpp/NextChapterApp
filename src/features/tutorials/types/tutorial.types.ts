export type TutorialPlacement = 'top' | 'bottom';

export type TutorialStatus =
  | 'not_started'
  | 'in_progress'
  | 'completed'
  | 'skipped';

export interface TutorialStep {
  id: string;
  target: string;
  title: string;
  description: string;
  placement?: TutorialPlacement;
}

export interface TutorialDefinition {
  id: string;
  version: number;
  steps: TutorialStep[];
}

export interface TutorialProgress {
  tutorialId: string;
  version: number;
  status: TutorialStatus;
  currentStep: number;
  completedAt?: string;
}

export interface TutorialRect {
  x: number;
  y: number;
  width: number;
  height: number;
}
