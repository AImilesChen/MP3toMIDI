import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";

export const metadata: Metadata = {
  title: "服务条款 — MP3toMIDI.cc",
  description:
    "MP3toMIDI.cc 服务条款：本地处理说明、知识产权责任、准确度免责声明与合法使用规范。",
  alternates: getAlternates("zh", "/terms"),
};

export default function ZhTermsPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[780px] space-y-6 px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          使用条款
        </span>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          服务条款
        </h1>
        <div className="space-y-4 text-sm leading-relaxed text-ink-secondary">
          <h2 className="font-display text-lg font-bold text-ink">1. 合法使用与版权责任</h2>
          <p>
            使用 MP3toMIDI.cc 时，你确认并保证你对所处理的音频、MIDI 与图片文件拥有合法版权或已获得权利人授权。将受版权保护的商业歌曲转为 MIDI 或提取和弦并不赋予你原作品的版权。
          </p>
          <h2 className="font-display text-lg font-bold text-ink">2. 准确度与按现状提供</h2>
          <p>
            本站工具按“现状（AS IS）”免费提供。自动音高检测、BPM 测算、调性与和弦识别在复杂混音下可能存在误差，输出结果仅供创作参考与练习辅助，不构成任何商业担保。
          </p>
          <h2 className="font-display text-lg font-bold text-ink">3. 联系方式</h2>
          <p>
            法律或版权相关事宜请联系{" "}
            <a href="mailto:support@mp3tomidi.cc" className="text-accent-hover underline">
              support@mp3tomidi.cc
            </a>
            。
          </p>
        </div>
      </div>
    </section>
  );
}
