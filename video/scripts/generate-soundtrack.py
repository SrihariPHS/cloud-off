#!/usr/bin/env python3
"""Generate an original, deterministic electronic bed for the CLOUD OFF film."""

from pathlib import Path
import wave
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "soundtrack.wav"
SAMPLE_RATE = 48_000
DURATION = 24.0
FRAMES = int(SAMPLE_RATE * DURATION)
RNG = np.random.default_rng(20261129)

t = np.arange(FRAMES, dtype=np.float64) / SAMPLE_RATE
left = np.zeros(FRAMES, dtype=np.float64)
right = np.zeros(FRAMES, dtype=np.float64)

chords = [
    (146.83, 174.61, 220.00),
    (130.81, 164.81, 196.00),
    (116.54, 146.83, 174.61),
    (130.81, 164.81, 196.00),
    (146.83, 174.61, 220.00),
    (130.81, 164.81, 196.00),
]

for index, chord in enumerate(chords):
    start = index * 4.0
    local = t - start
    envelope = np.clip(local / 0.8, 0, 1) * np.clip((4.0 - local) / 0.9, 0, 1)
    envelope[(local < 0) | (local > 4.0)] = 0
    for voice, frequency in enumerate(chord):
        phase = 2 * np.pi * frequency * local
        pad = np.sin(phase) + 0.22 * np.sin(phase * 2.002) + 0.08 * np.sin(phase * 3.001)
        pan = 0.25 + voice * 0.25
        left += pad * envelope * 0.028 * (1 - pan)
        right += pad * envelope * 0.028 * pan

for beat in range(48):
    start = beat * 0.5
    local = t - start
    envelope = np.exp(-np.maximum(local, 0) * 18) * (local >= 0)
    kick_phase = 2 * np.pi * (48 * local + 7 * (1 - np.exp(-np.maximum(local, 0) * 22)))
    kick = np.sin(kick_phase) * envelope * 0.16
    left += kick
    right += kick

    note = chords[min(int(start // 4), len(chords) - 1)][beat % 3] * 2
    pluck = np.sin(2 * np.pi * note * local) * np.exp(-np.maximum(local, 0) * 8) * (local >= 0)
    pluck *= 0.035 if beat % 2 == 0 else 0.022
    left += pluck * 0.8
    right += pluck

for half_beat in range(96):
    start = half_beat * 0.25 + 0.125
    local = t - start
    noise = RNG.standard_normal(FRAMES)
    high = np.concatenate(([0], np.diff(noise)))
    hat = high * np.exp(-np.maximum(local, 0) * 55) * (local >= 0) * 0.009
    left += hat
    right += np.roll(hat, 37)

for index, start in enumerate([3.5, 7.0, 11.5, 16.0, 20.0]):
    local = t - start
    envelope = np.exp(-((local + 0.15) / 0.32) ** 2)
    noise = RNG.standard_normal(FRAMES)
    smooth = np.convolve(noise, np.ones(18) / 18, mode="same")
    whoosh = smooth * envelope * 0.045
    pan = 0.3 if index % 2 == 0 else 0.7
    left += whoosh * (1 - pan)
    right += whoosh * pan

for frequency, delay in [(523.25, 0.0), (659.25, 0.12), (783.99, 0.24)]:
    local = t - (22.0 + delay)
    chime = np.sin(2 * np.pi * frequency * local) * np.exp(-np.maximum(local, 0) * 2.8) * (local >= 0)
    left += chime * 0.035
    right += chime * 0.035

fade = np.clip(t / 0.6, 0, 1) * np.clip((DURATION - t) / 1.0, 0, 1)
left *= fade
right *= fade
stereo = np.stack([left, right], axis=1)
peak = np.max(np.abs(stereo))
stereo = stereo / max(peak, 1e-9) * 0.55
pcm = np.int16(np.clip(stereo, -1, 1) * 32767)

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(OUTPUT), "wb") as wav:
    wav.setnchannels(2)
    wav.setsampwidth(2)
    wav.setframerate(SAMPLE_RATE)
    wav.writeframes(pcm.tobytes())

print(f"Wrote {OUTPUT.relative_to(ROOT)} ({DURATION:.0f}s, original score)")
