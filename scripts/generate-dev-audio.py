#!/usr/bin/env python3
"""
Generates the ORIGINAL, license-free audio assets bundled with the app.

Everything here is synthesised from noise and sine waves using only the Python
standard library, so there is no third-party audio to license.

  src/assets/audio/ambient/*.wav   – seamless ambient loops (used in production)
  src/assets/audio/dev/*.wav       – DEVELOPMENT-ONLY narration placeholder.
                                     It is a calm tone bed, NOT a guided
                                     meditation. Replace with real narration.

Run:  python3 scripts/generate-dev-audio.py
"""

import math
import os
import random
import struct
import wave

ROOT = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'audio')
SAMPLE_RATE = 16000
random.seed(7)


def write_wav(path, samples):
    peak = max(1e-6, max(abs(s) for s in samples))
    scale = 0.85 / peak
    frames = struct.pack('<%dh' % len(samples), *[int(max(-1.0, min(1.0, s * scale)) * 32767) for s in samples])
    with wave.open(path, 'wb') as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(SAMPLE_RATE)
        wav.writeframes(frames)
    print('wrote', os.path.relpath(path, os.path.join(ROOT, '..', '..', '..')), '%.1fs' % (len(samples) / SAMPLE_RATE))


def seconds(n):
    return int(n * SAMPLE_RATE)


class OnePole:
    """Simple one-pole low-pass filter."""

    def __init__(self, cutoff_hz):
        x = math.exp(-2.0 * math.pi * cutoff_hz / SAMPLE_RATE)
        self.a = 1.0 - x
        self.b = x
        self.y = 0.0

    def __call__(self, v):
        self.y = self.a * v + self.b * self.y
        return self.y


def white(n):
    return [random.uniform(-1.0, 1.0) for _ in range(n)]


def lowpass(signal, cutoff_hz, passes=1):
    out = signal
    for _ in range(passes):
        f = OnePole(cutoff_hz)
        out = [f(v) for v in out]
    return out


def highpass(signal, cutoff_hz):
    low = lowpass(signal, cutoff_hz)
    return [s - l for s, l in zip(signal, low)]


def make_loopable(signal, crossfade_seconds=1.0):
    """Crossfades the tail into the head so the loop point is inaudible."""
    n = seconds(crossfade_seconds)
    body = signal[:-n]
    tail = signal[-n:]
    for i in range(n):
        t = i / n
        body[i] = body[i] * t + tail[i] * (1.0 - t)
    return body


def lfo(i, period_seconds, phase=0.0):
    return 0.5 + 0.5 * math.sin(2.0 * math.pi * i / seconds(period_seconds) + phase)


def rain(length, darkness=1.0):
    n = seconds(length)
    bed = lowpass(white(n), 2400 / darkness, 2)
    bed = highpass(bed, 300)
    drops = [0.0] * n
    for _ in range(int(length * 120)):
        at = random.randrange(0, n - 400)
        f = random.uniform(1800, 4200) / darkness
        amp = random.uniform(0.15, 0.5)
        for k in range(400):
            env = math.exp(-k / 70.0)
            drops[at + k] += amp * env * math.sin(2 * math.pi * f * k / SAMPLE_RATE)
    return [0.9 * b + 0.5 * d for b, d in zip(bed, drops)]


def ocean(length):
    n = seconds(length)
    noise = lowpass(white(n), 900, 3)
    foam = lowpass(white(n), 3500, 1)
    out = []
    for i, (lo, hi) in enumerate(zip(noise, foam)):
        swell = lfo(i, length / 2.0) ** 2.2
        hiss = lfo(i, length / 2.0, phase=-0.9) ** 4
        out.append(lo * (0.3 + 1.2 * swell) + hi * 0.25 * hiss)
    return out


def forest(length):
    n = seconds(length)
    leaves = lowpass(white(n), 1600, 2)
    out = [v * (0.35 + 0.5 * lfo(i, length / 3.0)) for i, v in enumerate(leaves)]
    for _ in range(int(length * 0.9)):
        at = random.randrange(0, n - seconds(0.35))
        f0 = random.uniform(2200, 3600)
        sweep = random.uniform(-900, 900)
        dur = seconds(random.uniform(0.08, 0.2))
        for k in range(dur):
            t = k / dur
            env = math.sin(math.pi * t) ** 2
            f = f0 + sweep * t
            out[at + k] += 0.35 * env * math.sin(2 * math.pi * f * k / SAMPLE_RATE)
    return out


def river(length):
    n = seconds(length)
    rush = highpass(lowpass(white(n), 1800, 2), 250)
    bubbles = lowpass(white(n), 600, 2)
    out = []
    for i, (r, b) in enumerate(zip(rush, bubbles)):
        flow = 0.7 + 0.3 * lfo(i, 2.3) * lfo(i, 3.7, phase=1.2)
        out.append(r * flow + b * 0.9 * lfo(i, 1.1) * lfo(i, 0.73, phase=2.0))
    return out


def night_rain(length):
    n = seconds(length)
    out = rain(length, darkness=1.9)
    out = [v * 0.75 for v in out]
    for i in range(n):
        chirp = lfo(i, 0.55) ** 10 * lfo(i, length / 2.0, phase=0.4)
        out[i] += 0.09 * chirp * math.sin(2 * math.pi * 4300 * i / SAMPLE_RATE)
    return out


def wind(length):
    n = seconds(length)
    base = lowpass(white(n), 500, 3)
    gust = lowpass(white(n), 1400, 2)
    out = []
    for i, (b, g) in enumerate(zip(base, gust)):
        slow = lfo(i, length / 2.0) ** 1.5
        out.append(b * (0.5 + 0.9 * slow) + g * 0.35 * slow ** 3)
    return out


def tone_bed(length):
    """
    DEVELOPMENT-ONLY narration placeholder: a soft pad with gentle chimes so
    the player has real, seekable audio to drive. This is not a meditation.
    """
    n = seconds(length)
    out = [0.0] * n
    chord = [220.0, 277.18, 329.63, 440.0]
    for i in range(n):
        t = i / SAMPLE_RATE
        pad = 0.0
        for k, f in enumerate(chord):
            vib = 1.0 + 0.0015 * math.sin(2 * math.pi * (0.11 + 0.03 * k) * t)
            pad += math.sin(2 * math.pi * f * vib * t) / (k + 1.5)
        breathe = 0.55 + 0.45 * math.sin(2 * math.pi * t / 10.0)
        out[i] = 0.18 * pad * breathe
    for c in range(int(length / 7.5)):
        at = seconds(c * 7.5 + 2.0)
        f = random.choice([659.25, 783.99, 880.0, 1046.5])
        for k in range(seconds(3.5)):
            if at + k >= n:
                break
            env = math.exp(-k / seconds(1.1))
            out[at + k] += 0.22 * env * (math.sin(2 * math.pi * f * k / SAMPLE_RATE) + 0.3 * math.sin(2 * math.pi * f * 2 * k / SAMPLE_RATE))
    fade = seconds(1.5)
    for i in range(fade):
        out[i] *= i / fade
        out[n - 1 - i] *= i / fade
    return out


def main():
    ambient_dir = os.path.join(ROOT, 'ambient')
    dev_dir = os.path.join(ROOT, 'dev')
    os.makedirs(ambient_dir, exist_ok=True)
    os.makedirs(dev_dir, exist_ok=True)

    loop_len = 10.0
    generators = {
        'gentle-rain': rain,
        'ocean-waves': ocean,
        'forest': forest,
        'flowing-river': river,
        'night-rain': night_rain,
        'soft-wind': wind,
    }
    for name, gen in generators.items():
        signal = make_loopable(gen(loop_len + 1.0))
        write_wav(os.path.join(ambient_dir, name + '.wav'), signal)

    write_wav(os.path.join(dev_dir, 'meditation-placeholder.wav'), tone_bed(75.0))


if __name__ == '__main__':
    main()
