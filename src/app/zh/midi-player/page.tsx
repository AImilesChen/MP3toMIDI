import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { MidiPlayerWorkbench } from "@/components/tool/MidiPlayerWorkbench";
import { ZhToolPageTemplate } from "@/components/zh/ZhToolPageTemplate";

export const metadata: Metadata = {
  title: "免费在线 MIDI 播放器 — 浏览器试听 .mid 与钢琴卷帘预览",
  description:
    "无需安装编曲软件，直接在浏览器本地打开并播放任意 .mid / .midi 文件，实时同步钢琴卷帘音符网格与音量调节，100% 免费私密。",
  alternates: getAlternates("zh", "/midi-player"),
};

export default function ZhMidiPlayerPage() {
  return (
    <ZhToolPageTemplate
      slug="midi-player"
      h1="免费在线 MIDI 播放器"
      subtitle="无需安装 DAW 或播放器，直接在浏览器打开任意 .mid 文件，内置合成器即时试听并查看完整钢琴卷帘。"
      workbench={<MidiPlayerWorkbench />}
      stepsKicker="01 / 使用步骤"
      stepsHeading="3 步在线播放与检查 MIDI 文件"
      steps={[
        {
          title: "拖入 .mid 或 .midi 文件",
          desc: "从电脑或手机选择任意标准 MIDI 文件，毫秒级解析全部音轨与音符事件。",
        },
        {
          title: "在钢琴卷帘查看音高分布",
          desc: "自动适配音域范围，无需上下翻滚即可一眼看清所有高低音走向与和弦密度。",
        },
        {
          title: "点击播放即时试听",
          desc: "内置浏览器合成器实时发声，支持随时暂停/停止与音量微调。",
        },
      ]}
      table={{
        kicker: "02 / 实用场景",
        heading: "什么时候需要用在线 MIDI 播放器？",
        columns: ["使用场景", "传统痛点", "在线 MIDI 播放器优势"],
        rows: [
          ["下载 MIDI 曲谱验货", "Windows / macOS 双击 .mid 经常无法直接播放", "拖进网页 1 秒试听，确认音符对不对"],
          ["编曲素材快速筛选", "开 FL Studio / Logic 加载工程太耗时", "浏览器直接预览钢琴卷帘与旋律走向"],
          ["练琴与教学演示", "手机或教室电脑没装专业音乐软件", "打开网页即可发声并直观看到音符高低"],
        ],
      }}
      faqs={[
        {
          question: "为什么电脑自带播放器经常打不开 .mid 文件？",
          lead: "因为 MIDI 不包含音频波形，必须依靠合成器或音色库才能发声。",
          body: "现代系统默认移除了内置 MIDI 合成器。本工具内置了浏览器 Web Audio 合成器，拖入即可立刻听到声音。",
        },
        {
          question: "支持多轨道的 MIDI 文件吗？",
          lead: "支持，会自动合并解析所有音符轨道并在钢琴卷帘中展示。",
          body: "适合快速预览钢琴曲、流行旋律或和弦 MIDI 素材；如需分轨编辑音色，建议导入专业 DAW。",
        },
        {
          question: "播放完如果想转成 MP3 或五线谱怎么办？",
          lead: "可以直接使用顶部的“MIDI 转 MP3”或“五线谱”工具。",
          body: "全站工具共享同一套本地引擎，无需上传即可完成 MP3 导出、大谱表打印和 MusicXML 导出。",
        },
      ]}
    />
  );
}
