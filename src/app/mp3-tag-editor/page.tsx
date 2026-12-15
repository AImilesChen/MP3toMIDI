import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { Mp3TagEditorWorkbench } from "@/components/tool/Mp3TagEditorWorkbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Free Online MP3 Tag Editor — Edit ID3v2 Metadata & Album Art Locally",
  description:
    "Edit MP3 title, artist, album, year, track number, genre, comment, and album cover art directly in your browser. Lossless ID3v2.3 editing with zero uploads and no re-encoding.",
  alternates: getAlternates("en", "/mp3-tag-editor"),
};

const ID3_FIELD_GUIDE = [
  {
    field: "Track Title",
    frame: "TIT2",
    usage: "Song name shown in Apple Music, Spotify local files, Windows Explorer, and car stereos.",
  },
  {
    field: "Artist & Album Artist",
    frame: "TPE1 / TPE2",
    usage: "Performer name and compilation grouping so multi-artist albums stay organized.",
  },
  {
    field: "Album, Year & Track #",
    frame: "TALB / TYER / TRCK",
    usage: "Keeps album tracks sorted in the right order (e.g. 1/12) across desktop and mobile players.",
  },
  {
    field: "Genre & Comment",
    frame: "TCON / COMM",
    usage: "Helps DJs, podcasters, and musicians filter libraries or store BPM, musical key, and notes.",
  },
  {
    field: "Album Cover Art",
    frame: "APIC",
    usage: "Embeds a square JPG or PNG image directly inside the MP3 header for lock-screen and library artwork.",
  },
];

const MP3_TAG_EDITOR_FAQS: FaqItem[] = [
  {
    question: "Does editing MP3 tags reduce audio quality?",
    lead: "No — editing ID3v2 metadata is 100% lossless and never re-encodes your audio.",
    body: "ID3v2 tags live in a small header block at the very beginning of an MP3 file. Our editor only updates those header bytes and copies the original compressed MP3 audio frames bit-for-bit, so sound quality remains identical.",
  },
  {
    question: "Are my MP3 files or cover images uploaded to any server?",
    lead: "No, everything runs 100% locally inside your web browser.",
    body: "Your MP3 audio and album cover images stay in your device's browser memory and are never transmitted over the network. Closing or refreshing the tab clears all loaded data immediately.",
  },
  {
    question: "Which ID3 version does this MP3 Tag Editor save?",
    lead: "It reads ID3v2.3, ID3v2.4, and legacy ID3v1 tags, and saves clean ID3v2.3 with UTF-16 Unicode.",
    body: "ID3v2.3 with UTF-16 encoding is the most universally supported standard across Windows File Explorer, macOS Finder, iTunes/Apple Music, VLC, Android players, DJ software, and car audio systems—supporting English, CJK, and accented characters cleanly.",
  },
  {
    question: "What image size and format works best for MP3 album cover art?",
    lead: "A square JPG or PNG between 500×500 and 1000×1000 pixels gives the best balance of sharpness and file size.",
    body: "You can upload JPG, PNG, or WebP images. WebP files are automatically converted to standard JPEG locally in your browser so older media players and car stereos display the artwork properly.",
  },
  {
    question: "Can I strip all existing tags from an MP3 file?",
    lead: "Yes — click Clear All and then Save & Download .mp3.",
    body: "When every text field and cover image is empty, the tool strips both the ID3v2 header and any trailing ID3v1 block, exporting a clean, tag-free MP3 file.",
  },
];

export default function Mp3TagEditorPage() {
  return (
    <>
      <section
        aria-labelledby="mp3-tag-heading"
        className="overflow-hidden border-b border-hairline bg-paper pb-10 pt-6 sm:pb-14 sm:pt-8"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <h1
              id="mp3-tag-heading"
              className="mb-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Free Online MP3 Tag Editor
            </h1>
            <p className="mx-auto max-w-[68ch] text-base text-ink-secondary">
              Edit ID3v2 title, artist, album, year, genre, and album cover art right in your browser—100% lossless with zero uploads.
            </p>
          </div>

          <Mp3TagEditorWorkbench />
        </div>
      </section>

      {/* 3 Steps */}
      <section
        aria-labelledby="mp3-tag-steps-heading"
        className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            01 / How It Works
          </span>
          <h2
            id="mp3-tag-steps-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            How to Edit MP3 Tags &amp; Cover Art Online in 3 Steps
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 01
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Drop Your MP3 File
              </h3>
              <p className="text-sm text-ink-secondary">
                Load any .mp3 track from your computer or phone. Existing ID3v2 or ID3v1 tags and cover art are parsed instantly in your browser.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 02
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Update Metadata &amp; Artwork
              </h3>
              <p className="text-sm text-ink-secondary">
                Edit song title, artist, album, year, track number, genre, and comments—or upload a fresh JPG/PNG album cover image.
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                STEP 03
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                Save Lossless .mp3
              </h3>
              <p className="text-sm text-ink-secondary">
                Click Save &amp; Download to write a clean ID3v2.3 header without touching or re-encoding a single byte of your audio.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Supported ID3v2 Frames Reference Table */}
      <section
        aria-labelledby="mp3-tag-table-heading"
        className="overflow-hidden border-b border-hairline bg-paper py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            02 / ID3v2.3 Tag Reference
          </span>
          <h2
            id="mp3-tag-table-heading"
            className="mb-8 font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Supported MP3 Metadata Fields &amp; ID3v2 Frames
          </h2>

          <div className="overflow-x-auto rounded-[14px] border border-hairline bg-surface">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-subtle font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="px-5 py-3.5">Metadata Field</th>
                  <th className="px-5 py-3.5">ID3v2 Frame</th>
                  <th className="px-5 py-3.5">How Players Use It</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {ID3_FIELD_GUIDE.map((row) => (
                  <tr key={row.frame}>
                    <td className="px-5 py-3.5 font-display font-semibold text-ink">
                      {row.field}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-accent-hover">
                      {row.frame}
                    </td>
                    <td className="px-5 py-3.5 text-ink-secondary">{row.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="mp3-tag-editor" />
      <FaqSection items={MP3_TAG_EDITOR_FAQS} />
      <FinalCtaSection targetHref="/" />
    </>
  );
}
