import type { DetectedNote } from "./audio-to-midi";

export interface MidiPlayOptions {
  startOffsetSec?: number;
  playbackRate?: number;
}

export interface MidiPlaybackController {
  play: (
    notes: DetectedNote[],
    durationSec: number,
    volume: number,
    onTick: (currentSec: number) => void,
    onEnded: () => void,
    options?: MidiPlayOptions
  ) => Promise<void>;
  stop: () => void;
  setVolume: (volume: number) => void;
  dispose: () => void;
}

export function createMidiPlaybackController(): MidiPlaybackController {
  let toneModule: typeof import("tone") | null = null;
  let synth: import("tone").PolySynth | null = null;
  let part: import("tone").Part | null = null;
  let rafId: number | null = null;
  let endTimer: ReturnType<typeof setTimeout> | null = null;
  let isPlaying = false;

  const stopInternal = () => {
    isPlaying = false;

    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (endTimer !== null) {
      clearTimeout(endTimer);
      endTimer = null;
    }

    if (part) {
      try {
        part.stop(0);
        part.clear();
        part.dispose();
      } catch {
        // Ignore cleanup errors
      }
      part = null;
    }

    if (toneModule) {
      try {
        const transport = toneModule.getTransport();
        transport.stop();
        transport.cancel(0);
        transport.position = 0;
      } catch {
        // Ignore if transport is not initialized
      }
    }

    if (synth) {
      try {
        synth.releaseAll();
        synth.dispose();
      } catch {
        // Ignore if already disposed
      }
      synth = null;
    }
  };

  return {
    async play(notes, durationSec, volume, onTick, onEnded, options) {
      stopInternal();
      const startOffset = Math.max(0, Math.min(durationSec, options?.startOffsetSec ?? 0));
      const rate = Math.max(0.25, Math.min(2, options?.playbackRate ?? 1));
      const remainingSourceSec = Math.max(0.1, durationSec - startOffset);
      const scaledDurationSec = remainingSourceSec / rate;

      const Tone = await import("tone");
      toneModule = Tone;
      await Tone.start();

      synth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: "triangle" },
        envelope: {
          attack: 0.015,
          decay: 0.15,
          sustain: 0.45,
          release: 0.25,
        },
      }).toDestination();

      const db = volume <= 0.01 ? -60 : 20 * Math.log10(volume);
      synth.volume.value = db;

      const transport = Tone.getTransport();
      transport.stop();
      transport.cancel(0);
      transport.position = 0;

      const events = notes
        .filter((note) => note.time + note.duration > startOffset + 0.02)
        .map((note) => {
          const shiftedStart = Math.max(0, note.time - startOffset);
          const trimmedDur =
            note.time < startOffset
              ? Math.max(0.06, note.time + note.duration - startOffset)
              : Math.max(0.06, note.duration);
          return {
            time: shiftedStart / rate,
            name: note.name,
            duration: Math.max(0.05, trimmedDur / rate),
            velocity: Math.max(0.15, Math.min(1, note.velocity)),
          };
        });

      part = new Tone.Part((time, value) => {
        if (!isPlaying || !synth) return;
        synth.triggerAttackRelease(
          value.name,
          value.duration,
          time,
          value.velocity
        );
      }, events);

      part.start(0);
      isPlaying = true;
      transport.start("+0.02");

      const tick = () => {
        if (!isPlaying) return;
        const elapsedScaled = Math.max(0, transport.seconds);
        const currentSourceSec = Math.min(durationSec, startOffset + elapsedScaled * rate);
        if (elapsedScaled >= scaledDurationSec) {
          onTick(durationSec);
          stopInternal();
          onEnded();
          return;
        }
        onTick(currentSourceSec);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);

      endTimer = setTimeout(() => {
        if (isPlaying) {
          onTick(durationSec);
          stopInternal();
          onEnded();
        }
      }, Math.ceil((scaledDurationSec + 0.35) * 1000));
    },

    stop() {
      stopInternal();
    },

    setVolume(volume: number) {
      if (!synth) return;
      synth.volume.value = volume <= 0.01 ? -60 : 20 * Math.log10(volume);
    },

    dispose() {
      stopInternal();
    },
  };
}
