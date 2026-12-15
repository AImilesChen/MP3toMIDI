import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { MidiToSheetWorkbench } from "@/components/tool/MidiToSheetWorkbench";
import { ZhToolPageTemplate } from "@/components/zh/ZhToolPageTemplate";

export const metadata: Metadata = {
  title: "免费在线 MIDI 转五线谱工具 — 大谱表预览、打印 PDF 与导出 MusicXML",
  description:
    "在浏览器本地将 .mid / .midi 文件实时渲染为高音+低音大谱表五线谱，支持同步试听、缩放、一键打印导出 PDF 以及导出 MusicXML 导入 MuseScore。",
  alternates: getAlternates("zh", "/midi-to-sheet-music"),
};

export default function ZhMidiToSheetPage() {
  return (
    <ZhToolPageTemplate
      slug="midi-to-sheet-music"
      h1="免费在线 MIDI 转五线谱查看器"
      subtitle="在浏览器本地把任意 .mid 文件渲染为高音与低音大谱表五线谱，支持听音对照、打印 PDF 与导出 MusicXML。"
      workbench={<MidiToSheetWorkbench />}
      stepsKicker="01 / 使用步骤"
      stepsHeading="3 步将 MIDI 转为可打印五线谱"
      steps={[
        {
          title: "拖入 .mid 或 .midi 文件",
          desc: "选择本地 MIDI 文件，系统自动按中央 C（C4）分派右手高音谱号与左手低音谱号。",
        },
        {
          title: "大谱表预览与听音核对",
          desc: "自由缩放乐谱视图，点击播放按钮边听钢琴合成声边对照五线谱小节。",
        },
        {
          title: "打印 PDF 或导出 MusicXML",
          desc: "直接调用浏览器打印另存为 PDF 乐谱，或导出标准 .musicxml 文件在 MuseScore 中精修排版。",
        },
      ]}
      table={{
        kicker: "02 / 导出方式对比",
        heading: "PDF 打印与 MusicXML 导出有什么区别？",
        columns: ["导出方式", "是否可二次编辑", "适用人群"],
        rows: [
          ["浏览器打印 / 另存 PDF", "固定排版，适合直接阅读打印", "钢琴练习者、快速出谱核对旋律"],
          ["MusicXML (.musicxml)", "完全可编辑（音符/指法/歌词/力度）", "使用 MuseScore、Sibelius、Finale、Dorico 精修排版的用户"],
          ["在线大谱表视图", "即时缩放、实时试听", "临时查谱、无打谱软件的手机或平板环境"],
        ],
      }}
      faqs={[
        {
          question: "导出的 MusicXML 文件可以用什么软件打开？",
          lead: "支持几乎所有主流专业打谱软件。",
          body: "包括免费开源的 MuseScore，以及 Finale、Sibelius、Dorico、Guitar Pro 等，导入后可继续添加表情记号、踏板、指法和歌词。",
        },
        {
          question: "可以把 MP3 歌曲转成五线谱吗？",
          lead: "可以，分两步免费完成：先用首页“MP3 转 MIDI”得到 .mid，再拖到本页生成五线谱。",
          body: "全程均在浏览器本地运行，无需注册、零上传费用。",
        },
        {
          question: "为什么复杂钢琴曲转出的五线谱需要去 MuseScore 微调？",
          lead: "MIDI 记录的是毫秒级真实演奏时值，转乐谱时需要对节奏进行量化对齐。",
          body: "我们的网页视图提供清晰可读的大谱表草稿，若需出版级连音线与精确声部分离，导出 MusicXML 到 MuseScore 微调最省心。",
        },
      ]}
    />
  );
}
