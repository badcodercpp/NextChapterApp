import Tts from 'react-native-tts';

let initialised: Promise<boolean> | null = null;
let speechRequest = 0;

const swallow = () => undefined;

/**
 * Thin wrapper around device speech synthesis. Resolves `false` when no TTS
 * engine is available so callers can degrade silently.
 */
export function initSpeech(): Promise<boolean> {
  if (!initialised) {
    initialised = (async () => {
      try {
        await Tts.getInitStatus();
        await Tts.setDefaultRate(0.42, true).catch(swallow);
        await Tts.setDefaultPitch(0.95).catch(swallow);
        await Tts.setDefaultLanguage('en-US').catch(swallow);
        await Tts.setIgnoreSilentSwitch('ignore').catch(swallow);
        await Tts.setDucking(true).catch(swallow);
        return true;
      } catch {
        return false;
      }
    })();
  }
  return initialised;
}

export async function speak(text: string) {
  const request = ++speechRequest;
  const ready = await initSpeech();
  if (!ready || request !== speechRequest) {
    return;
  }
  try {
    await Tts.stop().catch(swallow);
    if (request !== speechRequest) {
      return;
    }
    Tts.speak(text);
  } catch {
    // Best-effort guidance.
  }
}

export function stopSpeaking() {
  speechRequest += 1;
  try {
    Tts.stop().catch(swallow);
  } catch {
    // Nothing to stop.
  }
}
