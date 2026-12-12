import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type {
  TutorialDefinition,
  TutorialProgress,
  TutorialRect,
} from '../types/tutorial.types';

import { FORCE_TUTORIAL } from '@env';
import { TutorialOverlay } from './TutorialOverlay';
import { View } from 'react-native';
import { tutorialStorage } from '../services/tutorialStorage';

export interface TutorialContextValue {
  registerTarget: (
    id: string,
    measure: () => Promise<TutorialRect | null>,
  ) => () => void;

  startTutorial: (
    tutorial: TutorialDefinition,
    force?: boolean,
  ) => Promise<void>;

  nextStep: () => void;
  previousStep: () => void;
  skipTutorial: () => void;
  closeTutorial: () => void;

  isActive: boolean;
}

export const TutorialContext = createContext<TutorialContextValue | null>(null);

interface TutorialProviderProps {
  children: React.ReactNode;
}

export function TutorialProvider({ children }: TutorialProviderProps) {
  const targets = useRef(new Map<string, () => Promise<TutorialRect | null>>());

  const [targetsVersion, setTargetsVersion] = useState(0);

  const [tutorial, setTutorial] = useState<TutorialDefinition | null>(null);

  const [currentStep, setCurrentStep] = useState(0);

  const [rect, setRect] = useState<TutorialRect | null>(null);

  const forceTutorial = FORCE_TUTORIAL === 'true';

  // Register UI targets.
  const registerTarget = useCallback(
    (id: string, measure: () => Promise<TutorialRect | null>) => {
      targets.current.set(id, measure);

      setTargetsVersion(value => value + 1);

      return () => {
        if (targets.current.get(id) === measure) {
          targets.current.delete(id);
          setTargetsVersion(value => value + 1);
        }
      };
    },
    [],
  );

  // Save tutorial progress.
  const saveProgress = useCallback(
    async (
      status: TutorialProgress['status'],
      step: number,
      definition: TutorialDefinition,
    ) => {
      await tutorialStorage.save({
        tutorialId: definition.id,
        version: definition.version,
        status,
        currentStep: step,
        completedAt:
          status === 'completed' ? new Date().toISOString() : undefined,
      });
    },
    [],
  );

  // Start or resume a tutorial.
  const startTutorial = useCallback(
    async (definition: TutorialDefinition, force = false) => {
      if (!definition.steps.length) {
        return;
      }

      const shouldForce = force || forceTutorial;

      const saved = await tutorialStorage.get(definition.id);

      // Skip completed tutorials unless force mode is enabled.
      if (
        !shouldForce &&
        saved?.version === definition.version &&
        (saved.status === 'completed' || saved.status === 'skipped')
      ) {
        return;
      }

      // Resume saved progress unless force mode is enabled.
      const initialStep = shouldForce
        ? 0
        : saved?.version === definition.version &&
          saved.status === 'in_progress'
        ? Math.min(Math.max(saved.currentStep, 0), definition.steps.length - 1)
        : 0;

      setRect(null);
      setCurrentStep(initialStep);
      setTutorial(definition);

      await saveProgress('in_progress', initialStep, definition);
    },
    [saveProgress, forceTutorial],
  );

  // Finish tutorial.
  const finishTutorial = useCallback(
    async (status: 'completed' | 'skipped') => {
      if (!tutorial) {
        return;
      }

      await saveProgress(status, currentStep, tutorial);

      setTutorial(null);
      setRect(null);
    },
    [tutorial, currentStep, saveProgress],
  );

  // Move to next step.
  const nextStep = useCallback(() => {
    if (!tutorial) {
      return;
    }

    if (currentStep >= tutorial.steps.length - 1) {
      finishTutorial('completed');
      return;
    }

    const next = currentStep + 1;

    setRect(null);
    setCurrentStep(next);

    saveProgress('in_progress', next, tutorial);
  }, [tutorial, currentStep, finishTutorial, saveProgress]);

  // Move to previous step.
  const previousStep = useCallback(() => {
    if (!tutorial || currentStep <= 0) {
      return;
    }

    const previous = currentStep - 1;

    setRect(null);
    setCurrentStep(previous);

    saveProgress('in_progress', previous, tutorial);
  }, [tutorial, currentStep, saveProgress]);

  // Skip tutorial.
  const skipTutorial = useCallback(() => {
    finishTutorial('skipped');
  }, [finishTutorial]);

  // Close without marking completed or skipped.
  const closeTutorial = useCallback(() => {
    setTutorial(null);
    setRect(null);
  }, []);

  const activeStep = tutorial?.steps[currentStep];

  // Measure current target.
  useEffect(() => {
    let cancelled = false;

    const measureTarget = async () => {
      if (!activeStep) {
        return;
      }

      const measure = targets.current.get(activeStep.target);

      if (!measure) {
        setRect(null);
        return;
      }

      try {
        const measuredRect = await measure();

        if (!cancelled) {
          setRect(measuredRect);
        }
      } catch {
        if (!cancelled) {
          setRect(null);
        }
      }
    };

    measureTarget();

    return () => {
      cancelled = true;
    };
  }, [activeStep, targetsVersion]);

  const contextValue = useMemo<TutorialContextValue>(
    () => ({
      registerTarget,
      startTutorial,
      nextStep,
      previousStep,
      skipTutorial,
      closeTutorial,
      isActive: Boolean(tutorial),
    }),
    [
      registerTarget,
      startTutorial,
      nextStep,
      previousStep,
      skipTutorial,
      closeTutorial,
      tutorial,
    ],
  );

  return (
    <TutorialContext.Provider value={contextValue}>
      <View className="flex-1">
        {children}

        {tutorial && activeStep && rect && (
          <TutorialOverlay
            step={activeStep}
            rect={rect}
            currentStep={currentStep}
            totalSteps={tutorial.steps.length}
            onNext={nextStep}
            onPrevious={previousStep}
            onSkip={skipTutorial}
          />
        )}
      </View>
    </TutorialContext.Provider>
  );
}
