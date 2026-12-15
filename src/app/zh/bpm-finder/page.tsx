import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { AudioAnalysisWorkbench } from "@/components/tool/AudioAnalysisWorkbench";
import { ZhToolPageTemplate } from "@/components/zh/ZhToolPageTemplate";

export const metadata: Metadata = {
  title: "免费在线 BPM 测速工具 — 不限次数、精准节拍器、无需注册",
  description:
    "在浏览器本地测算任意 MP3 或 WAV 音频的 BPM（每分钟节拍数）、精准小数 BPM、半速/倍速参考，附带实时节拍器与手动打拍（Tap Tempo）。",
  alternates: getAlternates("zh", "/bpm-finder"),
};

export default function ZhBpmFinderPage() {
  return (
    <ZhToolPageTemplate
      slug="bpm-finder"
      h1="免费在线 BPM 测速工具"
      subtitle="拖入 MP3 或 WAV 歌曲，在浏览器本地即时测算 BPM 速度、半速/倍速与音乐调性，内置节拍器与手动打拍验证。"
      workbench={<AudioAnalysisWorkbench mode="bpm" />}
      stepsKicker="01 / 使用步骤"
      stepsHeading="3 步测算歌曲准确 BPM"
      steps={[
        {
          title: "拖入 MP3 或 WAV 音频",
          desc: "选择需要测速的歌曲或伴奏片段，所有计算在浏览器本地完成，无需等待上传。",
        },
        {
          title: "查看速度、半速与倍速报告",
          desc: "同时展示整数 BPM、1 位小数精准 BPM、速度术语（如 Moderato）及半速/倍速参考。",
        },
        {
          title: "用节拍器或手动打拍校对",
          desc: "开启内置节拍器跟随原曲核对拍点，或点击 Tap Tempo 手动打拍二次确认。",
        },
      ]}
      table={{
        kicker: "02 / 常见曲风速度参考",
        heading: "主流音乐风格 BPM 速度对照表",
        columns: ["音乐风格", "常见 BPM 范围", "典型应用场景"],
        rows: [
          ["Hip-Hop / Lo-Fi / R&B", "70 – 95 BPM", "说唱伴奏、放松学习 BGM、慢板流行"],
          ["Pop / 华语流行 / Reggaeton", "95 – 120 BPM", "流行情歌、短视频配乐、轻快弹唱"],
          ["House / EDM / Techno", "120 – 135 BPM", "电子舞曲、DJ 混音对拍、健身歌单"],
          ["Drum & Bass / 双倍速 Trap", "140 – 175 BPM", "高能电音、跑酷剪辑、高速说唱"],
        ],
      }}
      faqs={[
        {
          question: "为什么有些歌测出来的 BPM 是实际的一半或两倍？",
          lead: "节奏型音乐（如 Trap 或摇滚）天然存在半速（Half-Time）与倍速（Double-Time）两种拍感。",
          body: "例如 140 BPM 的 Trap 也可以按 70 BPM 打拍。我们在报告中直接同时给出半速与倍速参考，并内置节拍器让你一听就确定哪档最贴合。",
        },
        {
          question: "测出来的 BPM 怎么在编曲软件里用？",
          lead: "把测得的 BPM 填进 DAW（如 FL Studio / Logic / Ableton）工程顶部速度栏即可对齐网格。",
          body: "这样你再拖入原曲或自己录制的乐器、切片采样时，小节线就能精准对齐。",
        },
        {
          question: "速度滑块（0.5× – 1.5×）有什么用？",
          lead: "可以实时试听变速后的效果并自动换算新的目标 BPM。",
          body: "非常方便 DJ 混音、翻唱调速或练琴慢放参考。",
        },
      ]}
    />
  );
}
