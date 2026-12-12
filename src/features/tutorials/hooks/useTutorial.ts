import { TutorialContext } from '../components/TutorialProvider';
import { useContext } from 'react';

export function useTutorial() {
  const context = useContext(TutorialContext);

  if (!context) {
    throw new Error('useTutorial must be used inside TutorialProvider');
  }

  return context;
}
