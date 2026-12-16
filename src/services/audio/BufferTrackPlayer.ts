import type {
  AudioBuffer,
  AudioBufferSourceNode,
  GainNode,
} from 'react-native-audio-api';
import type {
  AudioSource,
  TrackPlaybackStatus,
  TrackPlayerEvents,
  TrackPlayerLike,
} from './types';
import {
  clampVolume,
  getAudioContext,
  resumeAudioContext,
} from './audioContext';

const PROGRESS_INTERVAL_MS = 250;
const MIN_RATE = 0.5;
const MAX_RATE = 2;

/**
 * Seekable, rate-adjustable single-track player built on an in-memory
 * AudioBuffer. Web Audio source nodes are one-shot, so every play/seek creates
 * a fresh node; position is derived from the context clock rather than a
 * decrementing timer so it stays accurate across pauses and rate changes.
 */
export class BufferTrackPlayer implements TrackPlayerLike {
  status: TrackPlaybackStatus = 'idle';

  private buffer: AudioBuffer | null = null;
  private source: AudioBufferSourceNode | null = null;
  private gain: GainNode;
  private rate = 1;
  private volume = 1;
  /** Buffer position (seconds) at which the current node started. */
  private startOffset = 0;
  /** Context clock time when the current node started. */
  private startedAt = 0;
  private progressTimer: ReturnType<typeof setInterval> | null = null;
  private loadToken = 0;
  private released = false;

  constructor(private readonly events: TrackPlayerEvents = {}) {
    const context = getAudioContext();
    this.gain = context.createGain();
    this.gain.connect(context.destination);
  }

  get duration() {
    return this.buffer?.duration ?? 0;
  }

  async load(source: AudioSource) {
    const token = ++this.loadToken;
    this.stopNode();
    this.buffer = null;
    this.startOffset = 0;
    this.setStatus('loading');
    try {
      const buffer = await getAudioContext().decodeAudioData(source);
      if (token !== this.loadToken || this.released) {
        return;
      }
      this.buffer = buffer;
      this.setStatus('ready');
    } catch (error) {
      if (token === this.loadToken) {
        this.setStatus('error');
        this.events.onError?.(error);
      }
      throw error;
    }
  }

  play() {
    if (!this.buffer || this.status === 'playing' || this.released) {
      return;
    }
    if (this.status === 'ended' || this.startOffset >= this.duration) {
      this.startOffset = 0;
    }
    this.startNode(this.startOffset);
    this.setStatus('playing');
    this.startProgressTimer();
    this.emitProgress();
  }

  pause() {
    if (this.status !== 'playing') {
      return;
    }
    this.startOffset = this.getPosition();
    this.stopNode();
    this.setStatus('paused');
  }

  seekTo(positionSeconds: number) {
    if (!this.buffer) {
      return;
    }
    const clamped = Math.min(Math.max(0, positionSeconds), this.duration);
    const wasPlaying = this.status === 'playing';
    this.stopNode();
    this.startOffset = clamped;
    if (wasPlaying) {
      this.startNode(clamped);
    } else if (this.status === 'ended') {
      this.setStatus('paused');
    }
    this.emitProgress();
  }

  skip(deltaSeconds: number) {
    this.seekTo(this.getPosition() + deltaSeconds);
  }

  setRate(rate: number) {
    const next = Math.min(MAX_RATE, Math.max(MIN_RATE, rate));
    if (next === this.rate) {
      return;
    }
    if (this.status === 'playing') {
      // Re-anchor the clock so position stays continuous across the change.
      this.startOffset = this.getPosition();
      this.startedAt = getAudioContext().currentTime;
    }
    this.rate = next;
    if (this.source) {
      this.source.playbackRate.value = next;
    }
  }

  setVolume(volume: number) {
    this.volume = clampVolume(volume);
    const context = getAudioContext();
    this.gain.gain.setTargetAtTime(this.volume, context.currentTime, 0.05);
  }

  getPosition() {
    if (this.status !== 'playing' || !this.source) {
      return this.startOffset;
    }
    const elapsed = getAudioContext().currentTime - this.startedAt;
    return Math.min(this.duration, this.startOffset + elapsed * this.rate);
  }

  release() {
    this.released = true;
    this.loadToken++;
    this.stopNode();
    this.buffer = null;
    try {
      this.gain.disconnect();
    } catch {
      // Already disconnected.
    }
  }

  private startNode(offset: number) {
    const context = getAudioContext();
    resumeAudioContext().catch(() => undefined);
    const source = context.createBufferSource({ pitchCorrection: true });
    source.buffer = this.buffer;
    source.playbackRate.value = this.rate;
    source.connect(this.gain);
    source.onended = () => {
      if (this.source !== source) {
        return;
      }
      this.source = null;
      this.stopProgressTimer();
      this.startOffset = this.duration;
      this.setStatus('ended');
      this.emitProgress();
      this.events.onEnded?.();
    };
    this.source = source;
    this.startOffset = offset;
    this.startedAt = context.currentTime;
    source.start(0, offset);
  }

  private stopNode() {
    this.stopProgressTimer();
    const source = this.source;
    this.source = null;
    if (!source) {
      return;
    }
    source.onended = null;
    try {
      source.stop();
      source.disconnect();
    } catch {
      // Node may already have finished.
    }
  }

  private startProgressTimer() {
    this.stopProgressTimer();
    this.progressTimer = setInterval(
      () => this.emitProgress(),
      PROGRESS_INTERVAL_MS,
    );
  }

  private stopProgressTimer() {
    if (this.progressTimer) {
      clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  }

  private emitProgress() {
    this.events.onProgress?.({
      position: this.getPosition(),
      duration: this.duration,
    });
  }

  private setStatus(status: TrackPlaybackStatus) {
    if (this.status === status) {
      return;
    }
    this.status = status;
    this.events.onStatusChange?.(status);
  }
}
