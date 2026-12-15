import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { MidiToMp3Workbench } from "@/components/tool/MidiToMp3Workbench";
import { ZhToolPageTemplate } from "@/components/zh/ZhToolPageTemplate";

export const metadata: Metadata = {
  title: "免费在线 MIDI 转 MP3 转换器 — 浏览器本地合成 MP3 与无损 WAV",
  description:
    "无需安装音源插件，直接在浏览器本地将标准 MIDI（.mid）文件合成并编码为可播放的 128 kbps MP3 与无损 WAV 音频，免费且零上传。",
  alternates: getAlternates("zh", "/midi-to-mp3"),
};

export default function ZhMidiToMp3Page() {
  return (
    <ZhToolPageTemplate
      slug="midi-to-mp3"
      h1="免费在线 MIDI 转 MP3 转换器"
      subtitle="内置干净钢琴合成器与 MP3 编码器，在浏览器本地将任意 .mid 文件一键渲染为可播放的 MP3 或无损 WAV。"
      workbench={<MidiToMp3Workbench />}
      stepsKicker="01 / 使用步骤"
      stepsHeading="3 步在线将 MIDI 转为 MP3 音频"
      steps={[
        {
          title: "选择你的 .mid 文件",
          desc: "拖入任意标准 MIDI 文件，无需排队上传，无文件大小付费门槛。",
        },
        {
          title: "浏览器本地合成与编码",
          desc: "内置钢琴合成器自动将每个音符渲染为波形，并在本地完成 128 kbps MP3 与无损 WAV 编码。",
        },
        {
          title: "在线试听并一键下载",
          desc: "直接试听成品音频、查看钢琴卷帘，并按需保存为 .mp3 或无损 .wav 文件。",
        },
      ]}
      table={{
        kicker: "02 / 导出格式选择",
        heading: "MIDI 转 MP3 与 MIDI 转 WAV 怎么选？",
        columns: ["导出格式", "约 1 分钟体积", "最佳用途"],
        rows: [
          ["MIDI (.mid)", "约 1 – 50 KB", "导入编曲软件换音色、Synthesia 练琴或打五线谱"],
          ["MP3 (128 kbps)", "约 1 MB / 分钟", "微信/邮件分享小样、手机随时播放、剪辑背景音"],
          ["WAV (16-bit PCM)", "约 5 MB / 分钟", "无损导入视频剪辑软件或二次音频混音"],
        ],
      }}
      faqs={[
        {
          question: "为什么转出来的 MP3 是钢琴音色？",
          lead: "我们使用轻量内置钢琴合成器，确保无需下载几百 MB 音色库即可秒级出音频。",
          body: "MIDI 本身不携带真实乐器录音。如果你需要管弦乐、电吉他或特定 VST 音色，可以将 .mid 文件导入 GarageBand、FL Studio、Logic 或 Ableton 渲染。",
        },
        {
          question: "导出的 MP3 可以直接发到微信或手机播放吗？",
          lead: "可以，导出的标准 128 kbps MP3 兼容所有手机、车载和社交软件。",
          body: "如果需要给导出的 MP3 加上歌名、歌手和专辑封面，还可以直接去“MP3 标签编辑器”无损补全信息。",
        },
        {
          question: "转换过程需要把 MIDI 上传到服务器吗？",
          lead: "不需要，合成与 MP3 编码 100% 在你的浏览器本地运行。",
          body: "关闭标签页后所有内存数据立即销毁，充分保护你的原创旋律隐私。",
        },
      ]}
    />
  );
}
