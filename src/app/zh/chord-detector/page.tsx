import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { AudioAnalysisWorkbench } from "@/components/tool/AudioAnalysisWorkbench";
import { ZhToolPageTemplate } from "@/components/zh/ZhToolPageTemplate";

export const metadata: Metadata = {
  title: "免费在线和弦检测工具（Chord Detector）— 扒和弦、钢琴键位图与导出 MIDI",
  description:
    "在浏览器本地识别 MP3、WAV 歌曲的和弦走向，支持播放实时高亮、钢琴键位指法图、0.5× 慢放练琴、一键移调（变调夹）与导出和弦 .mid 文件。",
  alternates: getAlternates("zh", "/chord-detector"),
};

export default function ZhChordDetectorPage() {
  return (
    <ZhToolPageTemplate
      slug="chord-detector"
      h1="免费在线和弦检测工具（Chord Detector）"
      subtitle="本地识别 MP3 / WAV 歌曲和弦走向，实时同步钢琴键位图、慢放移调跟弹，并支持一键复制和弦谱与导出 .mid 和弦轨。"
      workbench={<AudioAnalysisWorkbench mode="chord" />}
      stepsKicker="01 / 使用步骤"
      stepsHeading="3 步完成歌曲扒和弦与跟弹练习"
      steps={[
        {
          title: "拖入 MP3 或 WAV 歌曲",
          desc: "文件 100% 在本地浏览器分析，秒级拆出整首歌的大/小三和弦时间轴、调性与 BPM。",
        },
        {
          title: "边放歌边看实时和弦与钢琴键位",
          desc: "播放时自动高亮当前和弦并预告下一小节，配钢琴键位图与三和弦试听，支持 0.5× 慢放与 ±6 半音移调。",
        },
        {
          title: "复制和弦谱或导出 .mid 伴奏轨",
          desc: "一键复制带时间戳的和弦进行发给乐队，或直接导出标准 .mid 和弦轨拖进 DAW 编曲。",
        },
      ]}
      table={{
        kicker: "02 / 经典流行和弦进行",
        heading: "常见流行歌曲万能和弦走向速查",
        columns: ["和弦进行（C 大调示例）", "级数标记", "听感与常见曲风"],
        rows: [
          ["C – G – Am – F", "I – V – vi – IV", "流行金曲万能公式，温暖大气"],
          ["Am – F – C – G", "vi – IV – I – V", "抒情热血流行、吉他弹唱高频走向"],
          ["F – G – Em – Am", "IV – V – iii – vi", "华语流行与日系动漫经典“4536”走向"],
          ["Dm – G – C – Am", "ii – V – I – vi", "爵士流行、轻快 R&B 常用进行"],
        ],
      }}
      faqs={[
        {
          question: "移调（Transpose）功能适合什么场景？",
          lead: "吉他夹变调夹（Capo）或翻唱升降调时，点一下就能换算出新调的对应和弦。",
          body: "例如原曲出现大量带大横按的升号和弦，降半音或升半音移调后，所有时间轴卡片、钢琴键位图和导出的 .mid 都会实时变成更好按的和弦。",
        },
        {
          question: "导出的和弦 .mid 文件里包含什么？",
          lead: "包含按原曲时间轴排列好的标准三和弦 MIDI 音符，并自动写入检测到的歌曲 BPM。",
          body: "你可以直接把它拖进 FL Studio、Logic、Ableton 或 GarageBand，换上钢琴、弦乐或 Pad 音色立刻当伴奏底轨使用。",
        },
        {
          question: "为什么重鼓点或失真吉他歌曲的和弦识别会有波动？",
          lead: "密集打击乐与高频失真泛音会干扰频谱里的和声判断。",
          body: "钢琴、木吉他、人声伴奏等清晰和声录音识别最准；复杂混音建议开启“单段循环”慢放复核关键段落。",
        },
      ]}
    />
  );
}
