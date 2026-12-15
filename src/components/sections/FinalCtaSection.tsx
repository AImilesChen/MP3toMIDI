import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";

export function FinalCtaSection({
  targetHref = "#workbench",
  locale = "en",
}: {
  targetHref?: string;
  locale?: Locale;
}) {
  const isZh = locale === "zh";
  const resolvedHref = targetHref.startsWith("#")
    ? targetHref
    : localePath(locale, targetHref);

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="overflow-hidden bg-paper pb-16 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[20px] border border-studio-border bg-studio p-8 text-studio-text sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="final-cta-heading"
              className="mb-3 font-display text-3xl font-bold sm:text-4xl"
            >
              {isZh ? "别再靠耳朵反复听音扒谱了" : "Stop Guessing Notes by Ear"}
            </h2>
            <p className="max-w-[52ch] text-base text-studio-muted">
              {isZh
                ? "把你电脑或手机里的 MP3、WAV 直接拖进 MP3toMIDI.cc，无需上传服务器，在线预览钢琴卷帘并一键导出标准 .mid 文件。"
                : "You already have the audio clip sitting on your device. Instead of replaying the same five seconds over and over—or risking sketchy upload sites—drop your file into MP3toMIDI.cc, check the notes on the Piano Roll, and grab your .mid file in one tab."}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5">
            <Link
              href={resolvedHref}
              className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg bg-accent px-6 font-display text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto"
            >
              {isZh ? "免费开始 MP3 转 MIDI" : "Convert My MP3 to MIDI — Free"}
            </Link>
            <span className="font-mono text-xs text-studio-muted">
              {isZh
                ? "浏览器本地运行 · 无需注册 · 导出标准 .mid"
                : "Runs locally in your browser · No signup · Standard .mid export"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
