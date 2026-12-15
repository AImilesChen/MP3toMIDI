import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";

export const metadata: Metadata = {
  title: "隐私政策 — MP3toMIDI.cc",
  description:
    "MP3toMIDI.cc 隐私政策：你的音频、MIDI 和封面图片全部在浏览器本地处理，绝不上传至我们的服务器。",
  alternates: getAlternates("zh", "/privacy"),
};

export default function ZhPrivacyPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[780px] space-y-6 px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          隐私保护
        </span>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          隐私政策
        </h1>
        <p className="font-mono text-xs text-ink-muted">最近更新：2026 年</p>

        <div className="space-y-4 text-sm leading-relaxed text-ink-secondary">
          <h2 className="font-display text-lg font-bold text-ink">1. 零音频与文件上传</h2>
          <p>
            MP3toMIDI.cc 的所有核心转换与分析功能（MP3/WAV/音频转 MIDI、MIDI 播放、BPM/调性/和弦检测、MIDI 转 MP3、五线谱渲染与 MP3 标签编辑）均 100% 在你的浏览器本地内存中执行。你的音频、MIDI 文件、麦克风录音与专辑封面图片从不上传到我们的服务器，关闭或刷新页面后即自动销毁。
          </p>

          <h2 className="font-display text-lg font-bold text-ink">2. 网站访问统计与 Cookie</h2>
          <p>
            仅在你通过底部弹窗选择“接受”后，我们才会加载 Google Analytics 4、Microsoft Clarity 与 Ahrefs Analytics 以收集匿名页面访问与稳定性数据。若你选择“仅必要”，这些统计脚本不会加载。
          </p>

          <h2 className="font-display text-lg font-bold text-ink">3. 联系方式</h2>
          <p>
            如对隐私政策有任何疑问，请发送邮件至{" "}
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
