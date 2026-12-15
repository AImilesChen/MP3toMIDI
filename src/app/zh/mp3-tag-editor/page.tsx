import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { Mp3TagEditorWorkbench } from "@/components/tool/Mp3TagEditorWorkbench";
import { ZhToolPageTemplate } from "@/components/zh/ZhToolPageTemplate";

export const metadata: Metadata = {
  title: "免费在线 MP3 标签编辑器 — 浏览器无损修改 ID3v2 信息与专辑封面",
  description:
    "直接在浏览器本地编辑 MP3 的歌曲标题、艺术家、专辑、年份、音轨号、流派、备注与专辑封面图。无损重写 ID3v2.3 标签，不重新编码音频、零上传。",
  alternates: getAlternates("zh", "/mp3-tag-editor"),
};

export default function ZhMp3TagEditorPage() {
  return (
    <ZhToolPageTemplate
      slug="mp3-tag-editor"
      h1="免费在线 MP3 标签编辑器"
      subtitle="浏览器本地修改 MP3 歌名、歌手、专辑、年份、流派与专辑封面图——100% 无损保留原音质，零服务器上传。"
      workbench={<Mp3TagEditorWorkbench />}
      stepsKicker="01 / 使用步骤"
      stepsHeading="3 步无损修改 MP3 标签与专辑封面"
      steps={[
        {
          title: "拖入你的 MP3 文件",
          desc: "自动解析并回填已有的 ID3v2.3 / ID3v2.4 / ID3v1 标签与原专辑封面，同时支持在线试听。",
        },
        {
          title: "编辑元数据与上传新封面",
          desc: "按需修改歌名、歌手、专辑、年份、音轨号、流派和备注，并可上传 JPG / PNG / WebP 封面图。",
        },
        {
          title: "无损保存并下载 .mp3",
          desc: "点击保存直接重写 ID3v2.3 文件头，不触碰音频波形数据，毫秒级导出无损新 MP3。",
        },
      ]}
      table={{
        kicker: "02 / 支持的 ID3v2 标签字段",
        heading: "MP3 元数据字段与 ID3v2 帧对照说明",
        columns: ["标签字段", "ID3v2 帧名", "播放器显示用途"],
        rows: [
          ["歌曲标题", "TIT2", "Apple Music、网易云本地音乐、Windows 资源管理器与车载屏幕显示歌名"],
          ["艺术家 / 专辑艺术家", "TPE1 / TPE2", "标注演唱者与合辑归类，避免精选集被拆散成多张专辑"],
          ["专辑 / 年份 / 音轨号", "TALB / TYER / TRCK", "按 1/12 顺序正确排列整张专辑曲目"],
          ["流派 / 备注", "TCON / COMM", "方便按曲风筛选，或写入歌曲 BPM、调性与制作说明"],
          ["专辑封面图", "APIC", "将方形 JPG/PNG 封面直接嵌入 MP3 头部，锁屏与列表美观展示"],
        ],
      }}
      faqs={[
        {
          question: "在线修改 MP3 标签会降低音质吗？",
          lead: "完全不会，修改 ID3v2 标签是 100% 无损操作。",
          body: "标签信息只存放在 MP3 文件最开头的元数据区，本工具只重写头部字节并原封不动复制原始音频帧，音质与原文件逐字节一致。",
        },
        {
          question: "写入中文歌名或歌手名在 Windows / 车载上会乱码吗？",
          lead: "不会，我们默认保存为通用性最强的 ID3v2.3 + UTF-16 Unicode 编码。",
          body: "相比部分老设备不兼容的 UTF-8 ID3v2.4，ID3v2.3 + UTF-16 在 Windows 资源管理器、macOS、iOS、Android、VLC 和绝大多数车载系统上都能清晰显示中文。",
        },
        {
          question: "专辑封面建议用什么尺寸和格式？",
          lead: "推荐使用 500×500 至 1000×1000 的正方形 JPG 或 PNG 图片。",
          body: "你也可以直接上传 WebP 图片，工具会在本地浏览器自动转成标准 JPEG 嵌入，避免老播放器无法识别封面。",
        },
      ]}
    />
  );
}
