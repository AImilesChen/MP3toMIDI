import type { Metadata } from "next";
import Link from "next/link";
import { getAlternates } from "@/i18n/config";

export const metadata: Metadata = {
  title: "关于 MP3toMIDI.cc — 免费、隐私优先的浏览器音频与 MIDI 工具箱",
  description:
    "了解 MP3toMIDI.cc 如何通过浏览器本地 AI 与音频 DSP 技术实现 100% 免费、零文件上传的 MP3 转 MIDI、和弦检测、BPM/调性分析与标签编辑。",
  alternates: getAlternates("zh", "/about"),
};

export default function ZhAboutPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[780px] space-y-6 px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          关于我们
        </span>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          关于 MP3toMIDI.cc
        </h1>
        <p className="text-base leading-relaxed text-ink-secondary">
          MP3toMIDI.cc 是一个 100% 免费、隐私优先的浏览器本地音频与 MIDI 工具箱，专为音乐学习者、独立编曲人、吉他/钢琴弹唱爱好者和教育工作者打造。
        </p>
        <p className="text-base leading-relaxed text-ink-secondary">
          与传统需要上传云端、排队等待或隐藏订阅付费墙的网站不同，我们的全部 10 款核心工具（包括 MP3/WAV 转 MIDI、MIDI 播放、MIDI 转 MP3、五线谱预览、BPM/调性/和弦分析与 MP3 标签编辑）均直接在你的浏览器本地运行。你的音频永远不会离开你的设备。
        </p>
        <div className="rounded-[14px] border border-hairline bg-surface p-6 text-sm text-ink-secondary">
          <h2 className="mb-2 font-display text-lg font-bold text-ink">开源致谢</h2>
          <p>
            音频转 MIDI 推理基于 Apache-2.0 协议的开源模型（@spotify/basic-pitch），MIDI 读写与播放基于 MIT 协议的 @tonejs/midi 与 Tone.js，本地 MP3 编码基于 LGPL-3.0 的 @breezystack/lamejs。
          </p>
        </div>
        <p className="text-sm text-ink-secondary">
          有任何建议、问题或合作意向，欢迎通过{" "}
          <a href="mailto:support@mp3tomidi.cc" className="font-medium text-accent-hover underline">
            support@mp3tomidi.cc
          </a>{" "}
          或{" "}
          <Link href="/zh/contact" className="font-medium text-accent-hover underline">
            联系与版权页
          </Link>{" "}
          与我们联系。
        </p>
      </div>
    </section>
  );
}
