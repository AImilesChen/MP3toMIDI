import type { DetectedNote } from "./audio-to-midi";

export interface RenderedAudioResult {
  mp3Bytes: Uint8Array;
  wavBytes: Uint8Array;
  mp3Url: string;
  wavUrl: string;
  durationSec: number;
  baseFileName: string;
}

function encodeWavMono16(samples: Float32Array, sampleRate: number): Uint8Array {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, samples.length * 2, true);

  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
  }
  return new Uint8Array(buffer);
}

/**
 * Synthesizes MIDI notes offline into clean piano-like audio and encodes both MP3 (128kbps) and WAV locally.
 */
export async function renderMidiToAudio(
  notes: DetectedNote[],
  durationSec: number,
  originalFileName: string
): Promise<RenderedAudioResult> {
  const sampleRate = 44100;
  const safeDuration = Math.min(300, Math.max(1, durationSec + 0.8));
  const numSamples = Math.ceil(safeDuration * sampleRate);
  const mix = new Float32Array(numSamples);

  for (const note of notes) {
    const freq = 440 * Math.pow(2, (note.midi - 69) / 12);
    const startIdx = Math.floor(Math.max(0, note.time) * sampleRate);
    const releaseTail = 0.35;
    const totalNoteSamples = Math.floor((note.duration + releaseTail) * sampleRate);
    const vel = Math.max(0.15, Math.min(1, note.velocity));

    for (let i = 0; i < totalNoteSamples && startIdx + i < numSamples; i++) {
      const dt = i / sampleRate;
      const attack = Math.min(1, dt / 0.012);
      const decayRate = dt > note.duration ? 7.0 : 2.2;
      const env = attack * Math.exp(-dt * decayRate) * vel;
      const wave =
        1.0 * Math.sin(2 * Math.PI * freq * dt) +
        0.3 * Math.sin(2 * Math.PI * 2 * freq * dt) * Math.exp(-dt * 1.6) +
        0.1 * Math.sin(2 * Math.PI * 3 * freq * dt) * Math.exp(-dt * 3.0);
      mix[startIdx + i] += wave * env * 0.28;
    }
  }

  // Soft-clipping normalization so polyphonic chords stay clean
  let peak = 0.001;
  for (let i = 0; i < numSamples; i++) {
    const abs = Math.abs(mix[i]);
    if (abs > peak) peak = abs;
  }
  const gain = peak > 0.92 ? 0.92 / peak : 1.0;
  const pcm16 = new Int16Array(numSamples);
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, mix[i] * gain));
    mix[i] = s;
    pcm16[i] = Math.round(s * 32767);
  }

  const wavBytes = encodeWavMono16(mix, sampleRate);

  // Encode MP3 locally using @breezystack/lamejs
  const lameModule = await import("@breezystack/lamejs");
  const Mp3Encoder =
    lameModule.Mp3Encoder ||
    (lameModule as unknown as { default?: { Mp3Encoder?: typeof lameModule.Mp3Encoder } })
      .default?.Mp3Encoder;

  if (!Mp3Encoder) {
    throw new Error("MP3_ENCODER_UNAVAILABLE");
  }

  const encoder = new Mp3Encoder(1, sampleRate, 128);
  const mp3Chunks: Uint8Array[] = [];
  const blockSize = 1152;

  for (let i = 0; i < pcm16.length; i += blockSize) {
    const chunk = pcm16.subarray(i, i + blockSize);
    const encoded = encoder.encodeBuffer(chunk);
    if (encoded.length > 0) {
      mp3Chunks.push(new Uint8Array(encoded));
    }
  }
  const flushed = encoder.flush();
  if (flushed.length > 0) {
    mp3Chunks.push(new Uint8Array(flushed));
  }

  const totalMp3Len = mp3Chunks.reduce((acc, c) => acc + c.byteLength, 0);
  const mp3Bytes = new Uint8Array(totalMp3Len);
  let offset = 0;
  for (const c of mp3Chunks) {
    mp3Bytes.set(c, offset);
    offset += c.byteLength;
  }

  const mp3Copy = new Uint8Array(mp3Bytes.byteLength);
  mp3Copy.set(mp3Bytes);
  const wavCopy = new Uint8Array(wavBytes.byteLength);
  wavCopy.set(wavBytes);

  const mp3Url = URL.createObjectURL(new Blob([mp3Copy], { type: "audio/mpeg" }));
  const wavUrl = URL.createObjectURL(new Blob([wavCopy], { type: "audio/wav" }));
  const baseFileName = originalFileName.replace(/\.[^/.]+$/, "") || "rendered-midi";

  return {
    mp3Bytes,
    wavBytes,
    mp3Url,
    wavUrl,
    durationSec: safeDuration,
    baseFileName,
  };
}
