import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { Workbench } from "@/components/tool/Workbench";
import { ZhToolPageTemplate } from "@/components/zh/ZhToolPageTemplate";

export const metadata: Metadata = {
  title: "免费在线音频转 MIDI 工具 — 支持 MP3、WAV、M4A、FLAC、OGG",
  description:
    "在浏览器本地将常见音频格式（MP3、WAV、M4A、FLAC、OGG）及麦克风录音转为可编辑的标准 .mid MIDI 文件，免费且零上传。",
  alternates: getAlternates("zh", "/audio-to-midi"),
};

export default function ZhAudioToMidiPage() {
  return (
    <ZhToolPageTemplate
      slug="audio-to-midi"
      h1="免费在线音频转 MIDI 转换器"
      subtitle="支持 MP3、WAV、M4A、FLAC、OGG 及麦克风实时录音，全程浏览器本地扒谱并导出标准 .mid。"
      workbench={<Workbench pageId="audio-to-midi" />}
      stepsKicker="01 / 使用步骤"
      stepsHeading="3 步将任意音频转为 MIDI"
      steps={[
        {
          title: "选择音频文件或麦克风录音",
          desc: "支持拖入手机语音备忘录（M4A）、无损 FLAC/WAV 或常见 MP3，也可直接现场哼唱录制。",
        },
        {
          title: "框选片段并调节精度",
          desc: "截取最干净的旋律段落，根据乐器复杂度在简洁、均衡、精细三档识别灵敏度间切换。",
        },
        {
          title: "导出 .mid 导入编曲软件",
          desc: "在线试听钢琴卷帘效果，一键下载标准 MIDI 导入 FL Studio、Logic、Ableton 或 GarageBand。",
        },
      ]}
      table={{
        kicker: "02 / 支持格式清单",
        heading: "音频转 MIDI 支持的输入格式",
        columns: ["音频格式", "典型来源", "浏览器本地支持"],
        rows: [
          ["MP3 (.mp3)", "歌曲下载、播客、伴奏素材", "全平台浏览器原生解码"],
          ["WAV (.wav)", "DAW 导出分轨、专业录音设备", "全平台无损 PCM 解码"],
          ["M4A / AAC", "iPhone 语音备忘录、手机录音", "Chrome / Edge / Safari 支持"],
          ["FLAC / OGG", "无损音乐库、游戏与开源音频素材", "现代桌面浏览器直接支持"],
        ],
      }}
      faqs={[
        {
          question: "手机录的哼唱（M4A）可以直接转成 MIDI 吗？",
          lead: "可以，只需把 M4A 录音拖入工作台或直接用“麦克风录制”功能。",
          body: "单人清唱旋律识别率很高，非常适合记录脑海里的副歌灵感并快速转成编曲软件里的 MIDI 音符。",
        },
        {
          question: "音频转 MIDI 会把人声和乐器分成不同轨道吗？",
          lead: "目前单次转换输出单一复音 MIDI 轨道。",
          body: "如果你的音频是完整乐队混音，建议先用人声/乐器分轨工具分离出钢琴或人声单轨，再丢进来转 MIDI 效果会干净很多。",
        },
        {
          question: "是否有限制每日转换次数？",
          lead: "完全不限次数，也无需注册登录。",
          body: "因为全部计算运行在你自己的浏览器中，不消耗服务器 GPU，因此可以无限次免费使用。",
        },
      ]}
    />
  );
}
