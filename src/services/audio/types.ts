/**
 * An audio source is either a bundled asset (`require('./file.wav')`) or a
 * remote/local file URL. Keeping this union lets catalog entries switch to
 * remote URLs later without touching the players.
 */
export type AudioSource = number | string;

export type TrackPlaybackStatus =
  | 'idle'
  | 'loading'
  | 'ready'
  | 'playing'
  | 'paused'
  | 'ended'
  | 'error';

export interface TrackProgress {
  /** Seconds elapsed in buffer time (independent of playback rate). */
  position: number;
  /** Total buffer duration in seconds. */
  duration: number;
}

export interface TrackPlayerEvents {
  onStatusChange?(status: TrackPlaybackStatus): void;
  onProgress?(progress: TrackProgress): void;
  onEnded?(): void;
  onError?(error: unknown): void;
}

export interface TrackPlayerLike {
  readonly status: TrackPlaybackStatus;
  readonly duration: number;
  load(source: AudioSource): Promise<void>;
  play(): void;
  pause(): void;
  seekTo(positionSeconds: number): void;
  skip(deltaSeconds: number): void;
  setRate(rate: number): void;
  setVolume(volume: number): void;
  getPosition(): number;
  release(): void;
}

export interface LoopPlayerLike {
  readonly isPlaying: boolean;
  load(source: AudioSource): Promise<void>;
  fadeIn(durationMs?: number): void;
  fadeOut(durationMs?: number): Promise<void>;
  setVolume(volume: number, rampMs?: number): void;
  release(): void;
}
