"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  createSamplePianoResult,
  formatTime,
  parseMidiFile,
  type ConversionResult,
} from "@/lib/audio-to-midi";
import { createMidiPlaybackController, type MidiPlaybackController } from "@/lib/midi-player";
import { trackEvent } from "@/lib/analytics";
import { useLocale } from "@/i18n/LocaleContext";
import { PianoRoll } from "./PianoRoll";

export function MidiPlayerWorkbench() {
  const isZh = useLocale() === "zh";
  const [dragActive, setDragActive] = useState(false);
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(0);
  const [volume, setVolume] = useState(0.8);

  const playerRef = useRef<MidiPlaybackController | null>(null);

  useEffect(() => {
    playerRef.current = createMidiPlaybackController();
    return () => {
      playerRef.current?.dispose();
    };
  }, []);

  const stopPlayback = useCallback(() => {
    playerRef.current?.stop();
    setIsPlaying(false);
    setPlayhead(0);
  }, []);

  const handleMidiFile = useCallback(
    async (file: File) => {
      stopPlayback();
      setErrorMsg(null);
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      if (ext !== "mid" && ext !== "midi") {
        setErrorMsg("Unsupported file format. Please choose a standard .mid or .midi file.");
        return;
      }
      try {
        const parsed = await parseMidiFile(file);
        setResult(parsed);
        trackEvent("upload_success", { page: "midi-player", format: "midi" });
      } catch {
        setErrorMsg("Unable to read this MIDI file. Please verify it is a valid .mid file.");
      }
    },
    [stopPlayback]
  );

  const handleTogglePlay = async () => {
    if (!result || !playerRef.current) return;
    if (isPlaying) {
      stopPlayback();
      return;
    }
    setIsPlaying(true);
    trackEvent("midi_preview_play", { page: "midi-player" });
    await playerRef.current.play(
      result.notes,
      result.durationSec,
      volume,
      (sec) => setPlayhead(sec),
      () => {
        setIsPlaying(false);
        setPlayhead(0);
      }
    );
  };

  return (
    <div
      id="workbench"
      aria-label="Online MIDI Player Workbench"
      className="w-full overflow-hidden rounded-[20px] border border-studio-border bg-studio text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-studio-border bg-studio-panel px-5 py-3.5">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-studio-muted">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>{isZh ? "浏览器本地合成器 · 已就绪" : "BROWSER SYNTHESIZER · READY"}</span>
        </div>
        {result ? (
          <button
            type="button"
            onClick={() => {
              stopPlayback();
              setResult(null);
            }}
            className="min-h-9 rounded-md border border-studio-border bg-studio px-3 font-mono text-xs text-studio-muted hover:border-studio-text hover:text-studio-text"
          >
            {isZh ? "加载其他 MIDI" : "Load Another MIDI"}
          </button>
        ) : null}
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {errorMsg ? (
          <div role="alert" className="rounded-lg border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-200">
            {errorMsg}
          </div>
        ) : null}

        {!result ? (
          <>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                const f = e.dataTransfer.files?.[0];
                if (f) void handleMidiFile(f);
              }}
              className={`flex min-h-[340px] flex-col items-center justify-center rounded-[14px] border-[1.5px] border-dashed px-6 py-14 text-center transition-colors sm:min-h-[380px] ${
                dragActive ? "border-accent bg-[#241E1B]" : "border-[#44403C] bg-[#1A1816] hover:border-accent/70"
              }`}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#322F2B] bg-[#221F1C] text-accent">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="7 5 19 12 7 19 7 5" />
                </svg>
              </div>
              <p className="mb-2 font-display text-xl font-bold text-studio-text sm:text-2xl">
                {isZh
                  ? "拖入任意 .mid 或 .midi 文件，在线播放并查看钢琴卷帘"
                  : "Drop any .mid or .midi file to play & inspect on Piano Roll"}
              </p>
              <p className="mb-5 font-mono text-xs text-studio-muted">
                {isZh
                  ? "浏览器内置合成器 · 可视化音符网格 · 无需安装 DAW"
                  : "Instant browser synthesizer · Visual note grid · No DAW required"}
              </p>
              <div className="mb-6 flex flex-wrap items-center justify-center gap-1.5 font-mono text-[11px] text-[#D6D3D1]">
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">.MID</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">.MIDI</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">{isZh ? "钢琴卷帘" : "Piano Roll"}</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">{isZh ? "内置合成器" : "Built-in Synth"}</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <label className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-lg bg-accent px-7 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto">
                  {isZh ? "选择 MIDI 文件" : "Select MIDI File"}
                  <input
                    type="file"
                    accept=".mid,.midi,audio/midi"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void handleMidiFile(f);
                    }}
                  />
                </label>
                <button
                  type="button"
                  onClick={async () => {
                    stopPlayback();
                    const sample = await createSamplePianoResult();
                    setResult(sample);
                  }}
                  className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg border border-[#3F3B36] px-6 text-sm font-medium text-studio-text transition-colors hover:border-studio-text hover:bg-[#262320] sm:w-auto"
                >
                  {isZh ? "加载示例 MIDI" : "Load Sample MIDI"}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-lg border border-studio-border bg-[#1B1917] px-4 py-3 text-xs text-studio-muted">
              <span>
                {isZh
                  ? "100% 浏览器本地播放，你的 MIDI 文件不会上传到服务器。"
                  : "Played locally in your browser. Your MIDI files are never uploaded to our servers."}
              </span>
            </div>
          </>
        ) : (
          <div className="space-y-4 rounded-[14px] border border-studio-border bg-[#1A1816] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="break-all rounded-md border border-studio-border bg-[#24211E] px-2.5 py-1 text-studio-text">
                {result.fileName}
              </span>
              <span className="text-studio-muted">
                {result.notes.length} notes · {formatTime(result.durationSec)}
              </span>
            </div>

            <PianoRoll
              notes={result.notes}
              durationSec={result.durationSec}
              currentTimeSec={playhead}
            />

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => void handleTogglePlay()}
                aria-label={isPlaying ? "Stop MIDI" : "Play MIDI"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3F3B36] bg-[#24211E] text-studio-text hover:border-accent hover:text-accent"
              >
                {isPlaying ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="6" width="12" height="12" rx="1" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </svg>
                )}
              </button>
              <span className="font-mono text-xs text-studio-muted">
                {formatTime(playhead)} / {formatTime(result.durationSec)} · Synth Piano
              </span>
              <label className="inline-flex items-center gap-2 font-mono text-xs text-studio-muted">
                <span>Vol</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setVolume(v);
                    playerRef.current?.setVolume(v);
                  }}
                  className="w-20 accent-accent"
                />
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
