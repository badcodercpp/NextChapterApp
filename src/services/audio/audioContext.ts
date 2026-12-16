import { AudioContext, AudioManager } from 'react-native-audio-api';

let sharedContext: AudioContext | null = null;
let sessionConfigured = false;

/**
 * One shared context for the whole app so narration, ambient loops and
 * previews mix through a single output and share the iOS audio session.
 */
export function getAudioContext(): AudioContext {
  if (!sharedContext || sharedContext.state === 'closed') {
    configureAudioSession();
    sharedContext = new AudioContext();
  }
  return sharedContext;
}

export function configureAudioSession() {
  if (sessionConfigured) {
    return;
  }
  sessionConfigured = true;
  // `playback` keeps audio alive in the background (with the UIBackgroundModes
  // entry in Info.plist) and respects the silent switch like other media apps.
  AudioManager.setSystemOptions({
    ios: {
      category: 'playback',
      mode: 'spokenAudio',
      options: ['allowAirPlay', 'allowBluetoothA2DP'],
    },
  });
  AudioManager.observeAudioInterruptions('gain');
}

export async function resumeAudioContext() {
  const context = getAudioContext();
  if (context.state === 'suspended') {
    await context.resume();
  }
}

export interface AudioInterruptionEvent {
  type: 'began' | 'ended';
  shouldResume: boolean;
}

export function addAudioInterruptionListener(
  listener: (event: AudioInterruptionEvent) => void,
) {
  configureAudioSession();
  const subscription = AudioManager.addSystemEventListener(
    'interruption',
    listener,
  );
  return () => subscription?.remove();
}

export const clampVolume = (value: number) => Math.min(1, Math.max(0, value));
