"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  createSamplePianoResult,
  formatTime,
  parseMidiFile,
  type ConversionResult,
} from "@/lib/audio-to-midi";
import { renderMidiToAudio, type RenderedAudioResult } from "@/lib/midi-to-audio";
import { trackEvent } from "@/lib/analytics";
import { useLocale } from "@/i18n/LocaleContext";
import { PianoRoll } from "./PianoRoll";

export function MidiToMp3Workbench() {
  const isZh = useLocale() === "zh";
  const [dragActive, setDragActive] = useState(false);
  const [midiData, setMidiData] = useState<ConversionResult | null>(null);
  const [rendered, setRendered] = useState<RenderedAudioResult | null>(null);
  const [rendering, setRendering] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (rendered?.mp3Url) URL.revokeObjectURL(rendered.mp3Url);
      if (rendered?.wavUrl) URL.revokeObjectURL(rendered.wavUrl);
    };
  }, [rendered]);

  const processMidiResult = useCallback(
    async (parsed: ConversionResult) => {
      setRendering(true);
      setErrorMsg(null);
      try {
        const audio = await renderMidiToAudio(
          parsed.notes,
          parsed.durationSec,
          parsed.fileName
        );
        if (rendered?.mp3Url) URL.revokeObjectURL(rendered.mp3Url);
        if (rendered?.wavUrl) URL.revokeObjectURL(rendered.wavUrl);
        setMidiData(parsed);
        setRendered(audio);
        trackEvent("conversion_success", { page: "midi-to-mp3" });
      } catch {
        setErrorMsg(
          "Unable to synthesize this MIDI file in your browser. Please verify it is a valid .mid file."
        );
      } finally {
        setRendering(false);
      }
    },
    [rendered]
  );

  const handleFile = useCallback(
    async (file: File) => {
      setErrorMsg(null);
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      if (ext !== "mid" && ext !== "midi") {
        setErrorMsg("Unsupported format. Please select a standard .mid or .midi file.");
        return;
      }
      try {
        setRendering(true);
        const parsed = await parseMidiFile(file);
        await processMidiResult(parsed);
      } catch {
        setRendering(false);
        setErrorMsg("Unable to read this MIDI file. Please verify it contains note events.");
      }
    },
    [processMidiResult]
  );

  const handleLoadSample = async () => {
    trackEvent("example_click", { page: "midi-to-mp3", location: "workbench" });
    const sample = await createSamplePianoResult();
    await processMidiResult(sample);
  };

  const triggerDownload = (url: string, filename: string) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    trackEvent("midi_download", { page: "midi-to-mp3" });
  };

  const handleReset = () => {
    if (rendered?.mp3Url) URL.revokeObjectURL(rendered.mp3Url);
    if (rendered?.wavUrl) URL.revokeObjectURL(rendered.wavUrl);
    setMidiData(null);
    setRendered(null);
    setErrorMsg(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div
      id="workbench"
      className="w-full overflow-hidden rounded-[20px] border border-studio-border bg-studio text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-studio-border bg-studio-panel px-5 py-3.5">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-studio-muted">
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${
              rendering ? "animate-pulse bg-amber-400" : "bg-emerald-500"
            }`}
          />
          <span>
            {rendering
              ? isZh
                ? "正在本地合成音频并编码 MP3..."
                : "SYNTHESIZING & ENCODING MP3 LOCALLY..."
              : isZh
                ? "本地 MIDI 合成与 MP3 编码引擎 · 已就绪"
                : "LOCAL MIDI SYNTH & MP3 ENCODER · READY"}
          </span>
        </div>

        {rendered && !rendering ? (
          <button
            type="button"
            onClick={handleReset}
            className="min-h-9 rounded-md border border-studio-border bg-studio px-3 font-mono text-xs text-studio-muted hover:border-studio-text hover:text-studio-text"
          >
            {isZh ? "转换其他 MIDI" : "Convert Another MIDI"}
          </button>
        ) : null}
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {errorMsg ? (
          <div role="alert" className="rounded-lg border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-200">
            {errorMsg}
          </div>
        ) : null}

        {!rendered && !rendering ? (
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
                if (f) void handleFile(f);
              }}
              className={`flex min-h-[340px] flex-col items-center justify-center rounded-[14px] border-[1.5px] border-dashed px-6 py-14 text-center transition-colors sm:min-h-[380px] ${
                dragActive ? "border-accent bg-[#241E1B]" : "border-[#44403C] bg-[#1A1816] hover:border-accent/70"
              }`}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#322F2B] bg-[#221F1C] text-accent">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 2v20" />
                  <path d="M8 6v12" />
                  <path d="M16 6v12" />
                  <path d="M4 10v4" />
                  <path d="M20 10v4" />
                </svg>
              </div>
              <p className="mb-2 font-display text-xl font-bold text-studio-text sm:text-2xl">
                {isZh
                  ? "拖入 .mid 或 .midi 文件，合成导出可播放的 MP3 与 WAV"
                  : "Drop your .mid or .midi file to render playable MP3 & WAV"}
              </p>
              <p className="mb-5 font-mono text-xs text-studio-muted">
                {isZh
                  ? "100% 浏览器本地合成与编码 · 零文件上传"
                  : "Synthesized & encoded 100% locally in your browser · Zero uploads"}
              </p>
              <div className="mb-6 flex flex-wrap items-center justify-center gap-1.5 font-mono text-[11px] text-[#D6D3D1]">
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">.MID</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">.MIDI</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">→ 128 kbps MP3</span>
                <span className="rounded border border-[#38342F] bg-[#24211E] px-2.5 py-0.5">{isZh ? "→ 无损 WAV" : "→ Lossless WAV"}</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <label className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-lg bg-accent px-7 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto">
                  {isZh ? "选择 MIDI 文件转换" : "Select MIDI File to Convert"}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".mid,.midi,audio/midi"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void handleFile(f);
                    }}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => void handleLoadSample()}
                  className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg border border-[#3F3B36] px-6 text-sm font-medium text-studio-text transition-colors hover:border-studio-text hover:bg-[#262320] sm:w-auto"
                >
                  {isZh ? "加载示例 MIDI" : "Load Sample MIDI"}
                </button>
              </div>
            </div>

            <div className="rounded-lg border border-studio-border bg-[#1B1917] px-4 py-3 text-xs text-studio-muted">
              {isZh
                ? "内置钢琴音色与 LAME MP3 编码器全程在浏览器本地运行，文件不上传服务器。"
                : "Synthesized locally in your browser using a clean piano synth and LAME MP3 encoder. Your files are never uploaded."}
            </div>
          </>
        ) : null}

        {rendering ? (
          <div className="rounded-lg border border-studio-border bg-[#1A1816] px-4 py-8 text-center font-mono text-xs text-studio-muted">
            Synthesizing notes and encoding 128 kbps MP3 locally in your browser...
          </div>
        ) : null}

        {rendered && midiData ? (
          <div className="space-y-4 rounded-[14px] border border-studio-border bg-[#1A1816] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="break-all rounded-md border border-studio-border bg-[#24211E] px-2.5 py-1 text-studio-text">
                {rendered.baseFileName}.mp3
              </span>
              <span className="text-studio-muted">
                {midiData.notes.length} notes · {formatTime(rendered.durationSec)} · 128 kbps MP3 &amp; PCM WAV
              </span>
            </div>

            <audio controls src={rendered.mp3Url} className="h-11 w-full rounded" />

            <PianoRoll
              notes={midiData.notes}
              durationSec={midiData.durationSec}
              currentTimeSec={0}
            />

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  triggerDownload(rendered.mp3Url, `${rendered.baseFileName}.mp3`)
                }
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto"
              >
                Download .mp3
              </button>

              <button
                type="button"
                onClick={() =>
                  triggerDownload(rendered.wavUrl, `${rendered.baseFileName}.wav`)
                }
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg border border-[#3F3B36] px-5 text-sm font-semibold text-studio-text transition-colors hover:border-studio-text hover:bg-[#262320] sm:w-auto"
              >
                Download .wav (Lossless)
              </button>
            </div>

            <p className="border-t border-studio-border pt-3 text-xs leading-relaxed text-studio-muted">
              Rendered locally using a lightweight piano synthesizer. For studio instrument libraries or multi-track mixing, open your .mid file in a DAW.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
