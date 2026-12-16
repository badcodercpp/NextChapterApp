import type { Meditation } from '../types';
import { useCallback } from 'react';
import { useCardAccess } from '@/components/foundation/AppCard/CardAccess';
import { useUserAccess } from '@/hooks/useUserAccess';

/**
 * Premium meditations are playable by premium members; everyone else is sent
 * to the premium screen through the existing card-access context.
 */
export function useMeditationAccess() {
  const { isPremiumUser } = useUserAccess();
  const access = useCardAccess();

  const isLocked = useCallback(
    (meditation: Meditation) => meditation.premium && !isPremiumUser,
    [isPremiumUser],
  );

  const requestAccess = useCallback(() => {
    access?.openPremium();
  }, [access]);

  return { isLocked, requestAccess };
}
