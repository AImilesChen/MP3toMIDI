import type { Metadata } from "next";
import { getAlternates } from "@/i18n/config";
import { Workbench } from "@/components/tool/Workbench";
import { RelatedToolsSection } from "@/components/sections/RelatedToolsSection";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "免费在线 MP3 转 MIDI 转换器 — 不限次数、本地处理、无需注册",
  description:
    "在浏览器本地免费将 MP3、WAV 音频转为标准 MIDI（.mid）文件。支持波形裁剪、麦克风录制、钢琴卷帘预览与在线试听，无需注册、零文件上传。",
  alternates: getAlternates("zh", "/"),
};

const ZH_HOME_FAQS: FaqItem[] = [
  {
    question: "MP3toMIDI.cc 真的完全免费吗？有没有隐藏付费墙？",
    lead: "是的，核心 MP3 转 MIDI 及全站 10 款音频工具 100% 免费使用。",
    body: "无需注册账号、无需绑定银行卡，也无下载水印。你可以直接上传音频、裁剪片段、在钢琴卷帘检查音符并导出标准 .mid 文件。",
  },
  {
    question: "我的音频文件会上传到服务器吗？",
    lead: "不会，你的音频文件永远不会离开你的设备。",
    body: "音频解码、裁剪、AI 音符识别与 MIDI 生成全部在你的浏览器本地运行。刷新或关闭标签页后，临时数据会立即从内存中释放。",
  },
  {
    question: "MP3 转 MIDI 对完整歌曲的识别准确度怎么样？",
    lead: "对独奏乐器（钢琴、原声吉他、清唱人声）效果最好，复杂多轨混音会存在误差。",
    body: "如果音频包含架子鼓、贝斯与厚重混响，自动扒谱可能会出现多音或漏音。建议先使用内置波形裁剪器截取 15–120 秒清晰的旋律片段，效果会显著提升。",
  },
  {
    question: "转换后的 .mid 文件可以用来干什么？",
    lead: "标准 .mid 文件可以直接导入所有主流编曲软件与练琴软件。",
    body: "你可以把下载的 .mid 拖入 FL Studio、Logic Pro、Ableton Live、GarageBand 更换真实乐器音色，或导入 MuseScore / Synthesia 生成五线谱与瀑布流练琴。",
  },
  {
    question: "为什么 MIDI 试听的声音和原 MP3 不一样？",
    lead: "MIDI 保存的是“音符乐谱指令”，而不是原始录音波形。",
    body: "MP3 记录了真实乐器音色与混响，而 MIDI 仅记录音高、时值与力度。网页内建的轻量合成器方便你快速听音纠错，真正编曲时可在 DAW 中自由替换任意音色插件。",
  },
];

export default function ZhHomePage() {
  return (
    <>
      <section
        aria-labelledby="zh-hero-heading"
        className="overflow-hidden border-b border-hairline bg-paper pb-10 pt-5 sm:pb-12 sm:pt-7"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1
                id="zh-hero-heading"
                className="font-display text-[1.9rem] font-bold leading-[1.1] tracking-tight text-ink sm:text-[2.4rem]"
              >
                免费在线 MP3 转 MIDI 转换器
              </h1>
              <p className="mt-1.5 text-[0.95rem] text-ink-secondary">
                上传 MP3/WAV 或麦克风录制，裁剪片段，在钢琴卷帘预览音符并一键导出标准 .mid 文件。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-ink-muted">
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 100% 免费
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 不限次数
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 无需注册
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-emerald-600">✓</span> 浏览器本地处理
              </span>
            </div>
          </div>

          <Workbench pageId="home" />
        </div>
      </section>

      {/* 01 / 3 步使用指南 */}
      <section
        aria-labelledby="zh-how-heading"
        className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            01 / 3 步快速上手
          </span>
          <h2
            id="zh-how-heading"
            className="mb-10 font-display text-3xl font-bold text-ink sm:text-4xl"
          >
            如何在浏览器本地把 MP3 转成 MIDI
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                步骤 01
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                上传音频或直接录音
              </h3>
              <p className="text-sm text-ink-secondary">
                拖入 MP3、WAV、M4A、FLAC 或 OGG 文件，也可以点击“麦克风录制”直接哼唱旋律，全程本地处理不上传云端。
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                步骤 02
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                裁剪片段并选择精度
              </h3>
              <p className="text-sm text-ink-secondary">
                拖动波形裁剪条截取最清晰的副歌或独奏乐句（建议 15–120 秒），并按需选择简洁、均衡或精细识别模式。
              </p>
            </article>
            <article className="rounded-[14px] border border-hairline bg-surface p-6">
              <span className="mb-3 inline-block rounded bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                步骤 03
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-ink">
                钢琴卷帘试听并下载 .mid
              </h3>
              <p className="text-sm text-ink-secondary">
                转换完成后立即在右侧钢琴卷帘检查每个音高与节奏，点击试听确认无误后一键下载标准 .mid 文件。
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 02 / 适用场景与真实边界 */}
      <section
        aria-labelledby="zh-cases-heading"
        className="overflow-hidden border-b border-hairline bg-paper py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
            02 / 适用场景与识别边界
          </span>
          <h2
            id="zh-cases-heading"
            className="mb-10 font-display text-3xl font-bold text-ink sm:text-4xl"
          >
            哪些音频转 MIDI 效果最好？
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-3 font-display text-lg font-bold text-ink">
                推荐输入（识别准确度高）
              </h3>
              <ul className="space-y-2 text-sm text-ink-secondary">
                <li>• 独奏钢琴、电钢、木吉他分解和弦与单音主旋律</li>
                <li>• 手机清唱/哼唱灵感备忘录（快速记录旋律草稿）</li>
                <li>• 已做人声/伴奏分离（Stem Splitter）后的单乐器音轨</li>
                <li>• 无损 WAV 或 192 kbps 以上清晰 MP3 片段</li>
              </ul>
            </div>
            <div className="rounded-[14px] border border-hairline bg-surface p-6">
              <h3 className="mb-3 font-display text-lg font-bold text-ink">
                真实边界（透明说明）
              </h3>
              <ul className="space-y-2 text-sm text-ink-secondary">
                <li>• 完整乐队混音（鼓 + 贝斯 + 人声 + 失真吉他叠加）容易产生杂音符</li>
                <li>• 重混响、低码率录音或强噪音环境会降低起音（Onset）检测精度</li>
                <li>• 本工具仅支持本地音频文件，不支持粘贴 YouTube / Spotify 链接扒音</li>
                <li>• 请仅转换你拥有合法版权或已获授权的音频素材</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <RelatedToolsSection excludeSlug="mp3-to-midi" locale="zh" />
      <FaqSection items={ZH_HOME_FAQS} locale="zh" />
      <FinalCtaSection targetHref="#workbench" locale="zh" />
    </>
  );
}
