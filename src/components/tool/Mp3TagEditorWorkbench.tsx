"use client";

import { useEffect, useRef, useState } from "react";
import {
  COMMON_GENRES,
  createEmptyTags,
  normalizeCoverImageFile,
  parseMp3File,
  writeMp3Tags,
  type Mp3Tags,
  type ParsedMp3File,
} from "@/lib/mp3-tags";
import { useLocale } from "@/i18n/LocaleContext";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function stripMp3Ext(name: string): string {
  return name.replace(/\.mp3$/i, "");
}

export function Mp3TagEditorWorkbench() {
  const isZh = useLocale() === "zh";
  const [parsed, setParsed] = useState<ParsedMp3File | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [outputName, setOutputName] = useState<string>("");
  const [fileSize, setFileSize] = useState<number>(0);
  const [tags, setTags] = useState<Mp3Tags>(createEmptyTags());
  const [initialTags, setInitialTags] = useState<Mp3Tags>(createEmptyTags());
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);

  // Sync object URL for audio preview
  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  // Sync object URL for cover art preview
  useEffect(() => {
    if (!tags.cover || tags.cover.data.length === 0) {
      setCoverUrl(null);
      return;
    }
    const blob = new Blob([new Uint8Array(tags.cover.data)], {
      type: tags.cover.mimeType || "image/jpeg",
    });
    const url = URL.createObjectURL(blob);
    setCoverUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [tags.cover]);

  async function handleMp3File(file: File) {
    setErrorMsg(null);
    setStatusMsg(null);

    const lower = file.name.toLowerCase();
    const isMp3 =
      lower.endsWith(".mp3") ||
      file.type === "audio/mpeg" ||
      file.type === "audio/mp3";

    if (!isMp3) {
      setErrorMsg("Please select an MP3 (.mp3) file to edit ID3v2 tags.");
      return;
    }
    if (file.size > 150 * 1024 * 1024) {
      setErrorMsg("File exceeds 150 MB browser limit. Please choose a smaller MP3.");
      return;
    }

    try {
      const result = await parseMp3File(file);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      const nextAudioUrl = URL.createObjectURL(file);

      setParsed(result);
      setFileName(file.name);
      setOutputName(stripMp3Ext(file.name));
      setFileSize(file.size);
      setTags({ ...result.tags });
      setInitialTags({ ...result.tags });
      setAudioUrl(nextAudioUrl);
      setStatusMsg(
        result.hasId3v2
          ? `Loaded existing ${result.id3v2Version} tags.`
          : result.hasId3v1
            ? "Loaded legacy ID3v1 tags (will upgrade to ID3v2.3 on save)."
            : "No existing ID3 tags found — ready to add metadata."
      );
    } catch {
      setErrorMsg("Could not read this MP3 file. Please check that the file is not corrupted.");
    }
  }

  async function handleCoverFile(file: File) {
    setErrorMsg(null);
    setStatusMsg(null);
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please select a JPG, PNG, or WebP image for the album cover.");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg("Cover image is too large (max 15 MB).");
      return;
    }
    try {
      const normalized = await normalizeCoverImageFile(file);
      setTags((prev) => ({ ...prev, cover: normalized }));
      setStatusMsg("Album cover updated — click Save & Download .mp3 to export.");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not process the selected cover image."
      );
    }
  }

  function handleExport() {
    if (!parsed) return;
    setIsExporting(true);
    setErrorMsg(null);

    try {
      const updatedBlob = writeMp3Tags(parsed, tags);
      const safeBase = (outputName.trim() || stripMp3Ext(fileName) || "tagged-audio").replace(
        /[<>:"/\\|?*]+/g,
        "-"
      );
      const downloadName = safeBase.toLowerCase().endsWith(".mp3")
        ? safeBase
        : `${safeBase}.mp3`;

      const url = URL.createObjectURL(updatedBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = downloadName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      setStatusMsg(
        `Saved ${downloadName} (${formatFileSize(updatedBlob.size)}) — 100% lossless audio preserved.`
      );
    } catch {
      setErrorMsg("Failed to write ID3v2 tags. Please try again.");
    } finally {
      setIsExporting(false);
    }
  }

  function handleClearAll() {
    setTags(createEmptyTags());
    setStatusMsg("All tag fields cleared — click Save & Download .mp3 to export.");
  }

  function handleReset() {
    setTags({ ...initialTags });
    setOutputName(stripMp3Ext(fileName));
    setStatusMsg("Restored original tags from the loaded MP3.");
  }

  function handleRemoveFile() {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setParsed(null);
    setFileName("");
    setOutputName("");
    setFileSize(0);
    setTags(createEmptyTags());
    setInitialTags(createEmptyTags());
    setAudioUrl(null);
    setErrorMsg(null);
    setStatusMsg(null);
  }

  const inputClass =
    "w-full rounded-lg border border-[#322F2B] bg-[#1C1A18] px-3 py-2 text-sm text-[#F5F2EC] placeholder:text-[#78716C] focus:border-accent focus:outline-none disabled:cursor-not-allowed disabled:opacity-45";
  const labelClass =
    "mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A8A29E]";

  return (
    <div className="w-full rounded-2xl border border-[#2C2A27] bg-studio p-5 text-[#F5F2EC] shadow-[0_24px_60px_-20px_rgba(20,19,18,0.45)] sm:p-6">
      <input
        ref={fileInputRef}
        type="file"
        accept=".mp3,audio/mpeg"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void handleMp3File(f);
          e.target.value = "";
        }}
      />
      <input
        ref={coverInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void handleCoverFile(f);
          e.target.value = "";
        }}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN: MP3 File + Audio Preview + Album Cover */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {!parsed ? (
            <div
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                const f = e.dataTransfer.files?.[0];
                if (f) void handleMp3File(f);
              }}
              className={`flex min-h-[250px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                dragActive
                  ? "border-accent bg-accent/10"
                  : "border-[#38342F] bg-[#1A1816] hover:border-accent/70"
              }`}
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#322F2B] bg-[#221F1C] text-accent">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              </div>
              <p className="font-display text-base font-bold text-[#F5F2EC]">
                {isZh ? "拖入 MP3 文件到这里" : "Drop an MP3 file here"}
              </p>
              <p className="mt-1 text-xs text-[#A8A29E]">
                {isZh
                  ? "本地读取 ID3v2.3 / ID3v2.4 / ID3v1 标签 · 零服务器上传"
                  : "Reads ID3v2.3, ID3v2.4 & ID3v1 tags locally · Zero uploads"}
              </p>
              <span className="mt-4 inline-flex min-h-10 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-white transition-colors hover:bg-accent-hover">
                {isZh ? "选择 MP3 文件" : "Choose MP3 File"}
              </span>
            </div>
          ) : (
            <div className="rounded-xl border border-[#2C2A27] bg-[#1A1816] p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-[#F5F2EC]">
                    {fileName}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#A8A29E]">
                    <span>{formatFileSize(fileSize)}</span>
                    <span>·</span>
                    <span className="rounded bg-[#262320] px-1.5 py-0.5 text-[#E7E5E4]">
                      {parsed.id3v2Version ?? (parsed.hasId3v1 ? "ID3v1" : "No ID3")}
                    </span>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-md border border-[#38342F] bg-[#221F1C] px-2.5 py-1 text-xs font-medium text-[#E7E5E4] transition-colors hover:border-[#57534E]"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveFile}
                    aria-label="Remove MP3 file"
                    className="rounded-md border border-[#38342F] bg-[#221F1C] px-2 py-1 text-xs text-[#A8A29E] transition-colors hover:border-red-500/50 hover:text-red-300"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {audioUrl ? (
                <div className="mt-3">
                  <audio
                    controls
                    src={audioUrl}
                    className="h-9 w-full"
                    preload="metadata"
                  />
                </div>
              ) : null}
            </div>
          )}

          {/* Album Cover Art Card */}
          <div className="flex flex-1 flex-col rounded-xl border border-[#2C2A27] bg-[#1A1816] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A8A29E]">
                Album Cover Art (APIC)
              </span>
              {tags.cover ? (
                <span className="font-mono text-[11px] text-[#A8A29E]">
                  {formatFileSize(tags.cover.data.length)}
                </span>
              ) : null}
            </div>

            <div className="my-auto flex flex-col items-center gap-4 py-2 text-center">
              <div className="relative flex h-44 w-44 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#322F2B] bg-[#141312]">
                {coverUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={coverUrl}
                    alt="MP3 album cover art preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1.5 text-[#78716C]">
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <span className="font-mono text-[11px]">No Cover Art</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col items-center gap-2.5">
                <p className="max-w-[30ch] text-xs text-[#A8A29E]">
                  Square JPG or PNG (e.g. 500×500 or 1000×1000) embedded directly into the MP3 header.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    disabled={!parsed}
                    onClick={() => coverInputRef.current?.click()}
                    className="rounded-lg border border-[#38342F] bg-[#24211E] px-3.5 py-1.5 text-xs font-semibold text-[#F5F2EC] transition-colors hover:border-accent disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {tags.cover ? "Change Cover" : "Upload Cover"}
                  </button>
                  {tags.cover ? (
                    <button
                      type="button"
                      onClick={() => setTags((prev) => ({ ...prev, cover: null }))}
                      className="rounded-lg border border-[#38342F] bg-transparent px-3.5 py-1.5 text-xs font-medium text-[#A8A29E] transition-colors hover:border-red-500/50 hover:text-red-300"
                    >
                      Remove
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Metadata Tag Form + Save CTA */}
        <div className="flex flex-col justify-between rounded-xl border border-[#2C2A27] bg-[#1A1816] p-4 sm:p-5 lg:col-span-7">
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#2C2A27] pb-3">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    parsed ? "bg-emerald-400" : "bg-[#57534E]"
                  }`}
                />
                <h2 className="font-display text-base font-bold text-[#F5F2EC]">
                  {isZh ? "ID3v2.3 标签元数据" : "ID3v2.3 Metadata Fields"}
                </h2>
              </div>

              {parsed ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-md border border-[#322F2B] px-2.5 py-1 text-xs font-medium text-[#D6D3D1] transition-colors hover:border-[#57534E]"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="rounded-md border border-[#322F2B] px-2.5 py-1 text-xs font-medium text-[#A8A29E] transition-colors hover:border-red-500/50 hover:text-red-300"
                  >
                    Clear All
                  </button>
                </div>
              ) : (
                <span className="font-mono text-[11px] text-[#A8A29E]">
                  Load an MP3 to unlock
                </span>
              )}
            </div>

            {errorMsg ? (
              <div
                role="alert"
                className="mb-4 rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
              >
                {errorMsg}
              </div>
            ) : null}

            {statusMsg && !errorMsg ? (
              <div className="mb-4 rounded-lg border border-emerald-500/30 bg-emerald-950/30 px-3 py-2 text-xs text-emerald-200">
                {statusMsg}
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="tag-title" className={labelClass}>
                  Track Title (TIT2)
                </label>
                <input
                  id="tag-title"
                  type="text"
                  disabled={!parsed}
                  value={tags.title}
                  onChange={(e) => setTags((p) => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. Midnight Piano"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="tag-artist" className={labelClass}>
                  Artist (TPE1)
                </label>
                <input
                  id="tag-artist"
                  type="text"
                  disabled={!parsed}
                  value={tags.artist}
                  onChange={(e) => setTags((p) => ({ ...p, artist: e.target.value }))}
                  placeholder="e.g. Alex Chen"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="tag-album" className={labelClass}>
                  Album (TALB)
                </label>
                <input
                  id="tag-album"
                  type="text"
                  disabled={!parsed}
                  value={tags.album}
                  onChange={(e) => setTags((p) => ({ ...p, album: e.target.value }))}
                  placeholder="e.g. Late Night Sessions"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="tag-album-artist" className={labelClass}>
                  Album Artist (TPE2)
                </label>
                <input
                  id="tag-album-artist"
                  type="text"
                  disabled={!parsed}
                  value={tags.albumArtist}
                  onChange={(e) =>
                    setTags((p) => ({ ...p, albumArtist: e.target.value }))
                  }
                  placeholder="e.g. Various Artists"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="tag-year" className={labelClass}>
                    Year (TYER)
                  </label>
                  <input
                    id="tag-year"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    disabled={!parsed}
                    value={tags.year}
                    onChange={(e) =>
                      setTags((p) => ({
                        ...p,
                        year: e.target.value.replace(/[^0-9]/g, "").slice(0, 4),
                      }))
                    }
                    placeholder="2026"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="tag-track" className={labelClass}>
                    Track # (TRCK)
                  </label>
                  <input
                    id="tag-track"
                    type="text"
                    disabled={!parsed}
                    value={tags.track}
                    onChange={(e) => setTags((p) => ({ ...p, track: e.target.value }))}
                    placeholder="1/10"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="tag-genre" className={labelClass}>
                  Genre (TCON)
                </label>
                <input
                  id="tag-genre"
                  type="text"
                  list="mp3-genre-presets"
                  disabled={!parsed}
                  value={tags.genre}
                  onChange={(e) => setTags((p) => ({ ...p, genre: e.target.value }))}
                  placeholder="Select or type genre"
                  className={inputClass}
                />
                <datalist id="mp3-genre-presets">
                  {COMMON_GENRES.map((g) => (
                    <option key={g} value={g} />
                  ))}
                </datalist>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="tag-comment" className={labelClass}>
                  Comment (COMM)
                </label>
                <input
                  id="tag-comment"
                  type="text"
                  disabled={!parsed}
                  value={tags.comment}
                  onChange={(e) => setTags((p) => ({ ...p, comment: e.target.value }))}
                  placeholder="Optional notes, BPM, key, or credits"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="tag-output-name" className={labelClass}>
                  Output Filename
                </label>
                <div className="flex items-center overflow-hidden rounded-lg border border-[#322F2B] bg-[#1C1A18] focus-within:border-accent">
                  <input
                    id="tag-output-name"
                    type="text"
                    disabled={!parsed}
                    value={outputName}
                    onChange={(e) => setOutputName(e.target.value)}
                    placeholder="my-track"
                    className="w-full bg-transparent px-3 py-2 text-sm text-[#F5F2EC] placeholder:text-[#78716C] focus:outline-none disabled:cursor-not-allowed disabled:opacity-45"
                  />
                  <span className="border-l border-[#322F2B] bg-[#24211E] px-3 py-2 font-mono text-xs text-[#A8A29E]">
                    .mp3
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-[#2C2A27] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[11px] text-[#A8A29E]">
              Lossless ID3v2.3 · No audio re-encoding · 100% local
            </p>
            <button
              type="button"
              disabled={!parsed || isExporting}
              onClick={handleExport}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-45"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>
                {isExporting
                  ? isZh
                    ? "正在保存..."
                    : "Saving..."
                  : isZh
                    ? "无损保存并下载 .mp3"
                    : "Save & Download .mp3"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
