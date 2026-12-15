import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { AudioAnalysisWorkbench } from "@/components/tool/AudioAnalysisWorkbench";
import { ZhToolPageTemplate } from "@/components/zh/ZhToolPageTemplate";

export const metadata: Metadata = {
  title: "免费在线调性检测工具（Key Finder）— 识别歌曲大小调与 Camelot 码",
  description:
    "在浏览器本地检测任意 MP3 或 WAV 音频的音乐调性（Key）、关系大小调、7 个音阶组成音、Camelot 和声混音兼容调与 12 音高能量谱。",
  alternates: getAlternates("zh", "/key-finder"),
};

export default function ZhKeyFinderPage() {
  return (
    <ZhToolPageTemplate
      slug="key-finder"
      h1="免费在线调性检测工具（Key Finder）"
      subtitle="拖入 MP3 或 WAV，在浏览器本地分析歌曲大小调、Camelot 混音码、音阶音符与 12 音高能量图。"
      workbench={<AudioAnalysisWorkbench mode="key" />}
      stepsKicker="01 / 使用步骤"
      stepsHeading="3 步识别歌曲调性与可用音阶"
      steps={[
        {
          title: "载入 MP3 或 WAV 歌曲",
          desc: "文件直接在浏览器本地解码并提取 12 个半音的频谱能量分布（Chromagram）。",
        },
        {
          title: "获取主调性、关系调与 Camelot 码",
          desc: "自动匹配 Krumhansl-Schmuckler 调性轮廓，输出最可能调性、关系大小调与 DJ 混音兼容调。",
        },
        {
          title: "查看 7 个音阶音符或移调",
          desc: "直接对照标出的 7 个音阶音符即兴独奏，或拖动半音移调滑块换算变调后的新调性。",
        },
      ]}
      table={{
        kicker: "02 / Camelot 混音速查",
        heading: "常用大小调与 Camelot 和声混音对照表",
        columns: ["音乐调性（大调 / 关系小调）", "Camelot 编号", "和声混音相邻兼容调"],
        rows: [
          ["C Major / A Minor", "8B / 8A", "7B (F) · 9B (G) · 8A (Am)"],
          ["G Major / E Minor", "9B / 9A", "8B (C) · 10B (D) · 9A (Em)"],
          ["D Major / B Minor", "10B / 10A", "9B (G) · 11B (A) · 10A (Bm)"],
          ["F Major / D Minor", "7B / 7A", "6B (Bb) · 8B (C) · 7A (Dm)"],
          ["Eb Major / C Minor", "5B / 5A", "4B (Ab) · 6B (Bb) · 5A (Cm)"],
        ],
      }}
      faqs={[
        {
          question: "什么是 Camelot 编号（如 8B、8A）？",
          lead: "Camelot 轮盘是 DJ 和编曲人用来快速判断两首歌能否和谐混音的编号系统。",
          body: "只要两首歌的编号相同、相差 ±1（如 8B 配 9B）或同数字大小调互换（8B 配 8A），直接衔接混音就不会跑调打架。",
        },
        {
          question: "为什么结果里经常同时提示大调和关系小调（如 C 大调与 A 小调）？",
          lead: "因为关系大小调共用完全相同的 7 个音阶音符。",
          body: "系统会根据主音重心给出最高置信度调性，同时列出关系调作为参考，方便你根据歌曲明暗情绪做最终确认。",
        },
        {
          question: "检测出来的音阶音符怎么用于人声修音（Auto-Tune）？",
          lead: "把检测出的根音与大小调（如 C Major）填入 Auto-Tune / Melodyne 的 Scale 设置即可。",
          body: "这样修音插件就会把跑偏的音高自动吸附到正确的 7 个调内音上。",
        },
      ]}
    />
  );
}
