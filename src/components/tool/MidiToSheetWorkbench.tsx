"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  createSamplePianoResult,
  formatTime,
  parseMidiFile,
  type ConversionResult,
} from "@/lib/audio-to-midi";
import { buildMusicXml } from "@/lib/midi-to-sheet";
import { createMidiPlaybackController, type MidiPlaybackController } from "@/lib/midi-player";
import { trackEvent } from "@/lib/analytics";
import { SheetMusicView } from "./SheetMusicView";

export function MidiToSheetWorkbench() {
  const [dragActive, setDragActive] = useState(false);
  const [midiData, setMidiData] = useState<ConversionResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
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

  const handleFile = useCallback(
    async (file: File) => {
      stopPlayback();
      setErrorMsg(null);
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      if (ext !== "mid" && ext !== "midi") {
        setErrorMsg("Unsupported format. Please select a standard .mid or .midi file.");
        return;
      }
      try {
        const parsed = await parseMidiFile(file);
        setMidiData(parsed);
        trackEvent("upload_success", { page: "midi-to-sheet-music", format: "midi" });
      } catch {
        setErrorMsg("Unable to read this MIDI file. Please verify it contains note events.");
      }
    },
    [stopPlayback]
  );

  const handleLoadSample = async () => {
    stopPlayback();
    setErrorMsg(null);
    trackEvent("example_click", { page: "midi-to-sheet-music", location: "workbench" });
    const sample = await createSamplePianoResult();
    setMidiData(sample);
  };

  const handleTogglePlay = async () => {
    if (!midiData || !playerRef.current) return;
    if (isPlaying) {
      stopPlayback();
      return;
    }
    setIsPlaying(true);
    trackEvent("midi_preview_play", { page: "midi-to-sheet-music" });
    await playerRef.current.play(
      midiData.notes,
      midiData.durationSec,
      0.8,
      (sec) => setPlayhead(sec),
      () => {
        setIsPlaying(false);
        setPlayhead(0);
      }
    );
  };

  const handleDownloadMusicXml = () => {
    if (!midiData) return;
    const xml = buildMusicXml(midiData.notes, midiData.fileName, 120);
    const blob = new Blob([xml], { type: "application/vnd.recordare.musicxml+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const base = midiData.fileName.replace(/\.[^/.]+$/, "") || "sheet-music";
    a.href = url;
    a.download = `${base}.musicxml`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    trackEvent("midi_download", { page: "midi-to-sheet-music" });
  };

  const handleReset = () => {
    stopPlayback();
    setMidiData(null);
    setErrorMsg(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div
      id="workbench"
      className="mx-auto w-full max-w-[1080px] overflow-hidden rounded-[20px] border border-studio-border bg-studio text-studio-text shadow-[0_24px_48px_-20px_rgba(20,19,18,0.28)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-studio-border bg-studio-panel px-5 py-3.5">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-studio-muted">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>LOCAL GRAND-STAFF NOTATION RENDERER · READY</span>
        </div>

        {midiData ? (
          <button
            type="button"
            onClick={handleReset}
            className="min-h-9 rounded-md border border-studio-border bg-studio px-3 font-mono text-xs text-studio-muted hover:border-studio-text hover:text-studio-text"
          >
            Load Another MIDI
          </button>
        ) : null}
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {errorMsg ? (
          <div role="alert" className="rounded-lg border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-200">
            {errorMsg}
          </div>
        ) : null}

        {!midiData ? (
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
              className={`rounded-[14px] border-[1.5px] border-dashed px-6 py-10 text-center transition-colors ${
                dragActive ? "border-accent bg-[#241E1B]" : "border-[#44403C] bg-[#1A1816]"
              }`}
            >
              <p className="mb-1.5 font-display text-lg font-semibold text-studio-text">
                Drop your .mid or .midi file to preview readable grand-staff sheet music
              </p>
              <p className="mb-6 font-mono text-xs text-studio-muted">
                Standard MIDI (.mid / .midi) · Treble &amp; Bass clefs · Export MusicXML for MuseScore
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <label className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-lg bg-accent px-6 font-display text-base font-semibold text-white hover:bg-accent-hover sm:w-auto">
                  Select MIDI File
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
                  className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg border border-[#3F3B36] px-5 text-sm font-medium text-studio-text hover:border-studio-text hover:bg-[#262320] sm:w-auto"
                >
                  Load Sample Sheet Music
                </button>
              </div>
            </div>

            <div className="rounded-lg border border-studio-border bg-[#1B1917] px-4 py-3 text-xs text-studio-muted">
              Rendered locally in your browser. Your MIDI files are never uploaded to our servers.
            </div>
          </>
        ) : (
          <div className="space-y-4 rounded-[14px] border border-studio-border bg-[#1A1816] p-4 sm:p-5">
            <SheetMusicView
              notes={midiData.notes}
              title={midiData.fileName}
              bpm={120}
            />

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-3">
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
                  {formatTime(playhead)} / {formatTime(midiData.durationSec)} · Listen While Reading
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadMusicXml}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-accent px-5 font-display text-sm font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto"
                >
                  Download .musicxml
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg border border-[#3F3B36] px-4 text-sm font-medium text-studio-text hover:border-studio-text hover:bg-[#262320] sm:w-auto"
                >
                  Print / Save PDF
                </button>
              </div>
            </div>

            <p className="border-t border-studio-border pt-3 text-xs leading-relaxed text-studio-muted">
              Automated notation splits notes at Middle C (C4) and quantizes to an eighth-note grid for learning previews. Complex polyrhythms or multi-voice scores may need cleanup in MuseScore using the exported .musicxml file.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
