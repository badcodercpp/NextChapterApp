import type {
  AudioBuffer,
  AudioBufferSourceNode,
  GainNode,
} from 'react-native-audio-api';
import type { AudioSource, LoopPlayerLike } from './types';
import {
  clampVolume,
  getAudioContext,
  resumeAudioContext,
} from './audioContext';

const DEFAULT_FADE_MS = 1200;

/**
 * Seamlessly looping ambient layer with smooth gain fades. Independent from
 * narration so its volume can be mixed separately.
 */
export class AmbientLoopPlayer implements LoopPlayerLike {
  private buffer: AudioBuffer | null = null;
  private source: AudioBufferSourceNode | null = null;
  private gain: GainNode;
  private targetVolume = 0.5;
  private loadToken = 0;
  private fadeOutTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(initialVolume = 0.5) {
    const context = getAudioContext();
    this.targetVolume = clampVolume(initialVolume);
    this.gain = context.createGain();
    this.gain.gain.value = 0;
    this.gain.connect(context.destination);
  }

  get isPlaying() {
    return this.source !== null;
  }

  async load(source: AudioSource) {
    const token = ++this.loadToken;
    const buffer = await getAudioContext().decodeAudioData(source);
    if (token === this.loadToken) {
      this.buffer = buffer;
    }
  }

  fadeIn(durationMs = DEFAULT_FADE_MS) {
    if (!this.buffer) {
      return;
    }
    this.clearFadeOut();
    const context = getAudioContext();
    resumeAudioContext().catch(() => undefined);
    if (!this.source) {
      const source = context.createBufferSource();
      source.buffer = this.buffer;
      source.loop = true;
      source.connect(this.gain);
      source.start(0);
      this.source = source;
    }
    const now = context.currentTime;
    this.gain.gain.cancelScheduledValues(now);
    this.gain.gain.setValueAtTime(this.gain.gain.value, now);
    this.gain.gain.linearRampToValueAtTime(
      this.targetVolume,
      now + durationMs / 1000,
    );
  }

  fadeOut(durationMs = DEFAULT_FADE_MS) {
    return new Promise<void>(resolve => {
      if (!this.source) {
        resolve();
        return;
      }
      this.clearFadeOut();
      const context = getAudioContext();
      const now = context.currentTime;
      this.gain.gain.cancelScheduledValues(now);
      this.gain.gain.setValueAtTime(this.gain.gain.value, now);
      this.gain.gain.linearRampToValueAtTime(0, now + durationMs / 1000);
      this.fadeOutTimer = setTimeout(() => {
        this.fadeOutTimer = null;
        this.stopSource();
        resolve();
      }, durationMs + 50);
    });
  }

  setVolume(volume: number, rampMs = 120) {
    this.targetVolume = clampVolume(volume);
    if (!this.source) {
      return;
    }
    const now = getAudioContext().currentTime;
    this.gain.gain.cancelScheduledValues(now);
    this.gain.gain.setValueAtTime(this.gain.gain.value, now);
    this.gain.gain.linearRampToValueAtTime(
      this.targetVolume,
      now + rampMs / 1000,
    );
  }

  release() {
    this.loadToken++;
    this.clearFadeOut();
    this.stopSource();
    this.buffer = null;
    try {
      this.gain.disconnect();
    } catch {
      // Already disconnected.
    }
  }

  private clearFadeOut() {
    if (this.fadeOutTimer) {
      clearTimeout(this.fadeOutTimer);
      this.fadeOutTimer = null;
    }
  }

  private stopSource() {
    const source = this.source;
    this.source = null;
    if (!source) {
      return;
    }
    try {
      source.stop();
      source.disconnect();
    } catch {
      // Node may already be stopped.
    }
  }
}
