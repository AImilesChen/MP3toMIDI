import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { Workbench } from "@/components/tool/Workbench";
import { ZhToolPageTemplate } from "@/components/zh/ZhToolPageTemplate";

export const metadata: Metadata = {
  title: "免费在线 WAV 转 MIDI 转换器 — 不限次数、无损本地、无需注册",
  description:
    "直接在浏览器本地将无损 PCM WAV（也兼容 MP3）录音转换为标准 MIDI（.mid）文件，附带波形裁剪、钢琴卷帘预览与在线试听，零服务器上传。",
  alternates: getAlternates("zh", "/wav-to-midi"),
};

export default function ZhWavToMidiPage() {
  return (
    <ZhToolPageTemplate
      slug="wav-to-midi"
      h1="免费在线 WAV 转 MIDI 转换器"
      subtitle="将无损 PCM WAV（也兼容 MP3）录音直接在浏览器本地转为标准 .mid 音符，支持裁剪与钢琴卷帘预览。"
      workbench={<Workbench pageId="wav-to-midi" ctaLabel="选择 WAV / 音频文件" />}
      stepsKicker="01 / 使用步骤"
      stepsHeading="3 步完成无损 WAV 转 MIDI"
      steps={[
        {
          title: "拖入 WAV 无损录音",
          desc: "选择 16-bit 或 24-bit PCM WAV 文件（同时兼容 MP3），无需等待漫长上传。",
        },
        {
          title: "裁剪关键旋律乐句",
          desc: "用内置波形裁剪器框选 15–120 秒最干净的独奏片段，转换更快、音高更稳。",
        },
        {
          title: "试听校对并下载 .mid",
          desc: "在钢琴卷帘检查识别出的音符与时值，试听满意后一键导出标准 .mid。",
        },
      ]}
      table={{
        kicker: "02 / 格式对比",
        heading: "WAV 与 MP3 转 MIDI 识别效果对比",
        columns: ["对比维度", "WAV（无损 PCM）", "MP3（有损压缩）"],
        rows: [
          ["高频瞬态保留", "完整保留钢琴/吉他起音细节", "低码率易出现高频模糊"],
          ["典型 1 分钟体积", "约 10 MB（44.1kHz 16-bit）", "约 1 – 1.5 MB（128–192 kbps）"],
          ["浏览器处理方式", "100% 本地解码，零上传延迟", "100% 本地解码，零上传延迟"],
          ["推荐场景", "DAW 导出分轨、录音笔原声、高品质扒谱", "日常歌曲片段、手机语音备忘录"],
        ],
      }}
      faqs={[
        {
          question: "为什么 WAV 转 MIDI 通常比低码率 MP3 更准？",
          lead: "WAV 是无损 PCM 波形，保留了完整的起音（Attack）与泛音细节。",
          body: "音高检测模型依赖清晰的高频瞬态来判断音符起止时间，无损 WAV 避免了 MP3 压缩伪影，尤其适合钢琴和木吉他独奏。",
        },
        {
          question: "WAV 文件体积较大，在浏览器里转换会不会很慢？",
          lead: "因为无需上传到服务器，反而省去了上传大文件的等待时间。",
          body: "只要先用波形裁剪器截取 15–120 秒片段，大多数桌面浏览器几秒内就能完成本地重采样与 AI 推理。",
        },
        {
          question: "这个页面支持直接上传 MP3 吗？",
          lead: "支持，WAV 转 MIDI 页面同样兼容 MP3、FLAC、M4A 与 OGG。",
          body: "即使你手头只有 MP3 文件，也可以直接拖入转换，无需来回切换页面。",
        },
      ]}
    />
  );
}
