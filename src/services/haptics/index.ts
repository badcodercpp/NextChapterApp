import { trigger } from 'react-native-haptic-feedback';

const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

const safeTrigger = (type: Parameters<typeof trigger>[0]) => {
  try {
    trigger(type, options);
  } catch {
    // Haptics are best-effort; never let them break a session.
  }
};

export const haptics = {
  /** Gentle tap for a breathing phase change. */
  phase: () => safeTrigger('impactLight'),
  /** Slightly firmer tap when a breathing cycle completes. */
  cycle: () => safeTrigger('impactMedium'),
  selection: () => safeTrigger('selection'),
  success: () => safeTrigger('notificationSuccess'),
};
